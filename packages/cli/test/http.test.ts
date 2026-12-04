import { once } from 'node:events'
import { createServer as createHttpServer, request } from 'node:http'
import type { IncomingHttpHeaders, Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import path from 'node:path'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js'
import { LATEST_PROTOCOL_VERSION } from '@modelcontextprotocol/sdk/types.js'
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { DocsData } from '../src/data.ts'
import { createHttpHandler, listen } from '../src/http.ts'

const data = new DocsData(path.resolve(import.meta.dirname, '../dist/data'))

interface Reply {
  readonly status: number
  readonly headers: IncomingHttpHeaders
  readonly body: string
}

/** A raw request, so a test can send any Host or Origin header. */
function send(
  url: string,
  method: string,
  headers: Record<string, string> = {},
  body?: string,
): Promise<Reply> {
  return new Promise((resolve, reject) => {
    const req = request(url, { method, headers }, (res) => {
      let text = ''
      res.setEncoding('utf8')
      res.on('data', (chunk: string) => {
        text += chunk
      })
      res.on('end', () =>
        resolve({ status: res.statusCode ?? 0, headers: res.headers, body: text }),
      )
    })
    req.on('error', reject)
    req.end(body)
  })
}

const urlOf = (server: Server, pathname: string): string =>
  `http://127.0.0.1:${(server.address() as AddressInfo).port}${pathname}`

const post = { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }
const initialize = JSON.stringify({
  jsonrpc: '2.0',
  id: 1,
  method: 'initialize',
  params: {
    protocolVersion: LATEST_PROTOCOL_VERSION,
    capabilities: {},
    clientInfo: { name: 'test', version: '1.0.0' },
  },
})

let local: Server

beforeAll(async () => {
  local = await listen({ host: '127.0.0.1', port: 0, data })
})
afterAll(async () => {
  local.close()
  await once(local, 'close')
})

describe('nyxwire mcp --http', () => {
  it('serves the tools to a Streamable HTTP client', async () => {
    const client = new Client({ name: 'test', version: '1.0.0' })
    await client.connect(new StreamableHTTPClientTransport(new URL(urlOf(local, '/mcp'))))
    try {
      const { tools } = await client.listTools()
      expect(tools.map((tool) => tool.name).sort()).toEqual([
        'get-component',
        'get-component-api',
        'get-docs-page',
        'get-tokens',
        'search-components',
        'search-docs',
      ])
      expect(client.getInstructions()).toMatch(/call search-components or search-docs/)
      const result = (await client.callTool({
        name: 'get-component',
        arguments: { name: 'NwDialogTitle' },
      })) as CallToolResult
      const first = result.content[0]
      expect(first?.type === 'text' ? first.text : '').toMatch(
        /^Source: @nyxwire\/vue \S+, dist\/docs\/components\/dialog\.md/,
      )
    } finally {
      await client.close()
    }
  })

  it('answers POST on /mcp and GET on /healthz', async () => {
    const stream = await send(urlOf(local, '/mcp'), 'GET', { Accept: 'text/event-stream' })
    expect(stream.status).toBe(405)
    expect(stream.headers.allow).toBe('POST, OPTIONS')
    expect((await send(urlOf(local, '/mcp'), 'DELETE')).status).toBe(405)
    const health = await send(urlOf(local, '/healthz'), 'GET')
    expect([health.status, health.body]).toEqual([200, 'ok\n'])
    expect((await send(urlOf(local, '/'), 'GET')).status).toBe(404)
  })

  it('on loopback, refuses other hosts and origins and allows local origins', async () => {
    const url = urlOf(local, '/mcp')
    expect((await send(url, 'POST', { ...post, Host: 'evil.example' }, initialize)).status).toBe(
      403,
    )
    const foreign = await send(url, 'POST', { ...post, Origin: 'https://evil.example' }, initialize)
    expect(foreign.status).toBe(403)
    const preflight = await send(url, 'OPTIONS', {
      Origin: 'http://localhost:5173',
      'Access-Control-Request-Method': 'POST',
    })
    expect(preflight.status).toBe(204)
    expect(preflight.headers['access-control-allow-origin']).toBe('http://localhost:5173')
  })

  it('on a public address, answers any host and origin', async () => {
    const server = createHttpServer(createHttpHandler(data, { loopbackOnly: false }))
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    try {
      const answer = await send(
        urlOf(server, '/mcp'),
        'POST',
        { ...post, Host: 'nyxwire.dissidence.ovh', Origin: 'https://example.com' },
        initialize,
      )
      expect(answer.status).toBe(200)
      expect(answer.headers['access-control-allow-origin']).toBe('*')
      const parsed = JSON.parse(answer.body) as { result: { serverInfo: { name: string } } }
      expect(parsed.result.serverInfo.name).toBe('nyxwire')
    } finally {
      server.close()
      await once(server, 'close')
    }
  })
})
