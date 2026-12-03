import { defineComponent, h, ref } from 'vue'
import { expect, test } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import {
  NwStepper,
  NwStepperDescription,
  NwStepperIndicator,
  NwStepperItem,
  NwStepperSeparator,
  NwStepperTitle,
  NwStepperTrigger,
} from '../../src/components/navigation/index.js'
import { expectNoAxeViolations, renderWithProvider } from '../helpers.js'

const Fixture = defineComponent({
  setup() {
    const step = ref<number | undefined>(1)
    return () =>
      h(
        NwStepper,
        {
          modelValue: step.value,
          'onUpdate:modelValue': (value: number | undefined) => {
            step.value = value
          },
        },
        () =>
          ['Select endpoint', 'Review route', 'Confirm'].map((title, index) =>
            h(NwStepperItem, { step: index + 1, 'data-testid': `step-${index + 1}` }, () => [
              h(NwStepperTrigger, {}, () => [
                h(NwStepperIndicator, {}, () => String(index + 1)),
                h(NwStepperTitle, { as: 'span' }, () => title),
              ]),
              h(NwStepperDescription, {}, () => `Stage ${index + 1}`),
              ...(index < 2 ? [h(NwStepperSeparator)] : []),
            ]),
          ),
      )
  },
})

test('linear stepper prevents skipping to the third stage', async () => {
  await renderWithProvider(Fixture)
  await expect.element(page.getByRole('button', { name: '3 Confirm' })).toBeDisabled()
})

test('stepper progression marks earlier stage completed', async () => {
  await renderWithProvider(Fixture)
  await userEvent.click(page.getByRole('button', { name: '2 Review route' }))
  await expect.element(page.getByTestId('step-1')).toHaveAttribute('data-state', 'completed')
  await expect.element(page.getByTestId('step-2')).toHaveAttribute('data-state', 'active')
})

test('stepper keyboard moves focus and activates next stage', async () => {
  await renderWithProvider(Fixture)
  await userEvent.tab()
  await userEvent.keyboard('{ArrowRight}{Enter}')
  await expect.element(page.getByTestId('step-2')).toHaveAttribute('data-state', 'active')
})

test('stepper items announce completed steps by the default indicator', async () => {
  await renderWithProvider(NwStepper, {
    props: {
      defaultValue: 2,
      items: ['Select endpoint', { title: 'Review route', description: 'Check the hops' }],
    },
  })
  await expect
    .element(page.getByRole('button', { name: 'Completed: Select endpoint' }))
    .toBeVisible()
  await expect.element(page.getByRole('button', { name: '2 Review route' })).toBeVisible()
  await expect.element(page.getByText('Check the hops')).toBeVisible()
})

test('stepper has no axe violations', async () => {
  const screen = await renderWithProvider(Fixture)
  await expectNoAxeViolations(screen.container)
})
