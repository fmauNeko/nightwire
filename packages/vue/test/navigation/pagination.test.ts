import { defineComponent, h, ref } from 'vue'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import {
  NwPagination,
  NwPaginationEllipsis,
  NwPaginationFirst,
  NwPaginationLast,
  NwPaginationList,
  NwPaginationListItem,
  NwPaginationNext,
  NwPaginationPrev,
} from '../../src/components/navigation/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

const Fixture = defineComponent({
  setup() {
    const current = ref(1)
    return () =>
      h(
        NwPagination,
        {
          page: current.value,
          'onUpdate:page': (value: number) => {
            current.value = value
          },
          total: 100,
          itemsPerPage: 10,
        },
        () =>
          h(NwPaginationList, {}, () => [
            h(NwPaginationFirst),
            h(NwPaginationPrev),
            ...[1, 2, 3].map((value) => h(NwPaginationListItem, { value })),
            h(NwPaginationEllipsis),
            h(NwPaginationNext),
            h(NwPaginationLast),
          ]),
      )
  },
})

test('pagination exposes current page and disables first/previous at the boundary', async () => {
  await renderWithProvider(Fixture)
  await expect
    .element(page.getByRole('button', { name: 'Page 1', exact: true }))
    .toHaveAttribute('aria-current', 'page')
  await expect.element(page.getByRole('button', { name: 'Previous page' })).toBeDisabled()
  await expect.element(page.getByRole('button', { name: 'First page' })).toBeDisabled()
})

test('pagination next updates v-model:page and aria-current', async () => {
  await renderWithProvider(Fixture)
  await userEvent.click(page.getByRole('button', { name: 'Next page' }))
  await expect
    .element(page.getByRole('button', { name: 'Page 2', exact: true }))
    .toHaveAttribute('aria-current', 'page')
})

test('pagination numbered item selects its page', async () => {
  await renderWithProvider(Fixture)
  await userEvent.click(page.getByRole('button', { name: 'Page 3', exact: true }))
  await expect
    .element(page.getByRole('button', { name: 'Page 3', exact: true }))
    .toHaveAttribute('data-selected', 'true')
})

test('pagination last reaches the final page and disables next', async () => {
  await renderWithProvider(Fixture)
  await userEvent.click(page.getByRole('button', { name: 'Last page' }))
  await expect.element(page.getByRole('button', { name: 'Next page' })).toBeDisabled()
})

test('pagination without a slot renders the full default control set', async () => {
  await renderWithProvider(NwPagination, {
    props: { total: 200, itemsPerPage: 10, defaultPage: 10, label: 'Audit pages' },
  })
  const nav = page.getByRole('navigation', { name: 'Audit pages' })
  await expect
    .element(nav.getByRole('button', { name: 'Page 10', exact: true }))
    .toHaveAttribute('aria-current', 'page')
  await userEvent.click(nav.getByRole('button', { name: 'First page' }))
  await expect
    .element(nav.getByRole('button', { name: 'Page 1', exact: true }))
    .toHaveAttribute('aria-current', 'page')
})

test('pagination navigation has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await expect.element(page.getByRole('navigation', { name: 'Pagination' })).toBeVisible()
  await expectNoAxeViolations(screen.container)
})
