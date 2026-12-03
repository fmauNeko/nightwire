import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'
import Fixture from './fixtures/ComboboxFixture.vue'

test('combobox keyboard opens navigates and selects an endpoint', async () => {
  await renderWithProvider(Fixture)
  await userEvent.click(page.getByRole('combobox'))
  await userEvent.keyboard('{ArrowDown}')
  await expect.element(page.getByRole('listbox')).toBeVisible()
  await userEvent.keyboard('{ArrowDown}{Enter}')
  await expect.element(page.getByRole('status')).toHaveTextContent('"Circuit hub"')
})

test('combobox filters matching endpoint text', async () => {
  await renderWithProvider(Fixture)
  await userEvent.fill(page.getByRole('combobox'), 'Arc')
  await expect.element(page.getByRole('option', { name: 'Arc relay' })).toBeVisible()
  await expect.element(page.getByRole('option', { name: 'Circuit hub' })).not.toBeInTheDocument()
})

test('combobox shows empty results', async () => {
  await renderWithProvider(Fixture)
  await userEvent.fill(page.getByRole('combobox'), 'missing')
  await expect.element(page.getByText('No endpoints found')).toBeVisible()
})

test('combobox supports multiple v-model selections and selected ARIA', async () => {
  await renderWithProvider(Fixture, { props: { multiple: true } })
  await userEvent.click(page.getByRole('button', { name: 'Show options' }))
  await userEvent.click(page.getByRole('option', { name: 'Arc relay' }))
  await userEvent.click(page.getByRole('option', { name: 'Circuit hub' }))
  await expect.element(page.getByRole('status')).toHaveTextContent('["Arc relay","Circuit hub"]')
  await expect
    .element(page.getByRole('option', { name: 'Arc relay' }))
    .toHaveAttribute('aria-selected', 'true')
})

test('combobox Escape closes with focus on input', async () => {
  await renderWithProvider(Fixture)
  await userEvent.fill(page.getByRole('combobox'), 'Arc')
  await userEvent.keyboard('{Escape}')
  await expect.element(page.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false')
  await expect.element(page.getByRole('combobox')).toHaveFocus()
})

test('combobox disabled item and open portal are accessible', async () => {
  await renderWithProvider(Fixture)
  await userEvent.click(page.getByRole('button', { name: 'Show options' }))
  await expect
    .element(page.getByRole('option', { name: 'Ice relay' }))
    .toHaveAttribute('data-disabled')
  await expect
    .element(page.getByRole('option', { name: 'Ice relay' }))
    .toHaveAttribute('aria-disabled', 'true')
  await expect
    .poll(
      () =>
        document.getAnimations().filter((animation) => animation.playState === 'running').length,
    )
    .toBe(0)
  // 'region': portalled popups sit outside the harness's landmarks; real apps render inside <main>.
  await expectNoAxeViolations(document.body, { disableRules: ['region'] })
})
