/* `nyxwire mcp --http`: the MCP server over Streamable HTTP at /mcp. It is stateless: each POST gets
   its own server and transport, so any replica can answer any request. */
import { once } from 'node:events'
import { createServer as createHttpServer } from 'node:http'
import type { IncomingMessage, RequestListener, Server, ServerResponse } from 'node:http'
import type { AddressInfo } from 'node:net'
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js'
import { DocsData } from './data.ts'
import { createServer } from './mcp.ts'

export function isLoopback(hostname: string): boolean {
  return ['localhost', '::1', '[::1]'].includes(hostname) || hostname.startsWith('127.')
}

function hostnameOf(value: string): string | undefined {
  try {
    return new URL(value.includes('://') ? value : `http://${value}`).hostname
  } catch {
    return undefined
  }
}

function reply(
  res: ServerResponse,
  status: number,
  message: string,
  headers: Record<string, string> = {},
): void {
  res.writeHead(status, { 'Content-Type': 'application/json', ...headers })
  res.end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32000, message }, id: null }))
}

async function serve(data: DocsData, req: IncomingMessage, res: ServerResponse): Promise<void> {
  const server = createServer(data)
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  })
  res.on('close', () => void server.close())
  try {
    await server.connect(transport)
    await transport.handleRequest(req, res)
  } catch (error) {
    console.error(error)
    if (!res.headersSent) reply(res, 500, 'Internal server error.')
  }
}

/**
 * Answers POST /mcp, its CORS preflight and GET /healthz. With `loopbackOnly`, for a server on
 * 127.0.0.1, it refuses any Host or Origin that is not loopback, so a web page cannot reach it
 * through DNS rebinding. Otherwise any origin may call it: the docs it serves are public.
 */
export function createHttpHandler(
  data: DocsData,
  { loopbackOnly }: { readonly loopbackOnly: boolean },
): RequestListener {
  const allowed = (value: string | undefined): boolean => {
    if (!loopbackOnly) return true
    const hostname = value === undefined ? undefined : hostnameOf(value)
    return hostname !== undefined && isLoopback(hostname)
  }
  return (req, res) => {
    const { host, origin } = req.headers
    if (!allowed(host) || (origin !== undefined && !allowed(origin))) {
      reply(res, 403, 'Forbidden: this server only answers requests from this machine.')
      return
    }
    if (origin !== undefined) {
      res.setHeader('Access-Control-Allow-Origin', loopbackOnly ? origin : '*')
      if (loopbackOnly) res.setHeader('Vary', 'Origin')
    }
    const { pathname } = new URL(req.url ?? '/', 'http://localhost')
    if (pathname === '/healthz' && (req.method === 'GET' || req.method === 'HEAD')) {
      res.writeHead(200, { 'Content-Type': 'text/plain' }).end('ok\n')
      return
    }
    if (pathname !== '/mcp') {
      res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found\n')
      return
    }
    if (req.method === 'OPTIONS') {
      res
        .writeHead(204, {
          'Access-Control-Allow-Methods': 'POST',
          'Access-Control-Allow-Headers':
            'Accept, Authorization, Content-Type, Last-Event-ID, Mcp-Protocol-Version, Mcp-Session-Id',
          'Access-Control-Max-Age': '86400',
        })
        .end()
      return
    }
    if (req.method !== 'POST') {
      // Without sessions there is no stream to open with GET and nothing to end with DELETE.
      reply(res, 405, 'Method not allowed.', { Allow: 'POST, OPTIONS' })
      return
    }
    void serve(data, req, res)
  }
}

export async function listen({
  host,
  port,
  data = new DocsData(),
}: {
  readonly host: string
  readonly port: number
  readonly data?: DocsData
}): Promise<Server> {
  const server = createHttpServer(createHttpHandler(data, { loopbackOnly: isLoopback(host) }))
  // Outlast the idle connections a reverse proxy keeps open (Traefik: 90 s), so the proxy never
  // sends a request on a connection Node is closing.
  server.keepAliveTimeout = 95_000
  server.listen(port, host)
  await once(server, 'listening')
  return server
}

export async function runHttp(options: {
  readonly host: string
  readonly port: number
}): Promise<void> {
  const server = await listen(options)
  const { address, port } = server.address() as AddressInfo
  const shown = address.includes(':') ? `[${address}]` : address
  console.log(`Nyxwire MCP server: http://${shown}:${port}/mcp`)
  const stop = (): void => {
    server.close()
  }
  process.once('SIGINT', stop)
  process.once('SIGTERM', stop)
  await once(server, 'close')
}
