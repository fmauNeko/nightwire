import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'
import Fixture from './fixtures/ListboxFixture.vue'

test('listbox keyboard selects into single v-model', async () => {
  await renderWithProvider(Fixture)
  await userEvent.tab()
  await userEvent.keyboard('{ArrowDown}{Enter}')
  await expect.element(page.getByRole('status')).toHaveTextContent('"TLS"')
  await expect
    .element(page.getByRole('option', { name: 'TLS' }))
    .toHaveAttribute('aria-selected', 'true')
})

test('listbox supports multiple selection and toggles selected options', async () => {
  await renderWithProvider(Fixture, { props: { multiple: true } })
  await userEvent.click(page.getByRole('option', { name: 'TCP' }))
  await userEvent.click(page.getByRole('option', { name: 'TLS' }))
  await expect.element(page.getByRole('status')).toHaveTextContent('["TCP","TLS"]')
  await expect.element(page.getByRole('listbox')).toHaveAttribute('aria-multiselectable', 'true')
  await userEvent.click(page.getByRole('option', { name: 'TCP' }))
  await expect.element(page.getByRole('status')).toHaveTextContent('["TLS"]')
})

test('listbox filter drives consumer filtering', async () => {
  await renderWithProvider(Fixture, { props: { filter: true } })
  await userEvent.fill(page.getByRole('textbox', { name: 'Filter protocols' }), 'tl')
  await expect.element(page.getByRole('option', { name: 'TLS' })).toBeVisible()
  await expect.element(page.getByRole('option', { name: 'TCP' })).not.toBeInTheDocument()
})

test('listbox typeahead skips disabled options', async () => {
  await renderWithProvider(Fixture)
  await userEvent.tab()
  await userEvent.keyboard('tl{Enter}')
  await expect.element(page.getByRole('status')).toHaveTextContent('"TLS"')
})

test('listbox disabled root blocks selection', async () => {
  await renderWithProvider(Fixture, { props: { disabled: true } })
  await userEvent.click(page.getByRole('option', { name: 'TCP' }), { force: true })
  await expect.element(page.getByRole('status')).toHaveTextContent('null')
})

test('listbox groups and disabled options are accessible', async () => {
  await renderWithProvider(Fixture)
  await expect.element(page.getByRole('group', { name: 'Transports' })).toBeVisible()
  await expect.element(page.getByRole('option', { name: 'QUIC' })).toHaveAttribute('data-disabled')
  await expectNoAxeViolations(document.body)
})
