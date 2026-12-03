import { injectFieldRootContext } from 'reka-ui'
import { computed, type ComputedRef } from 'vue'

/** Attributes that join a control to the NwField around it. */
export interface NwFieldControlAttrs {
  readonly id?: string
  readonly name?: string
  readonly disabled?: true
  readonly required?: true
  readonly 'aria-labelledby'?: string
  readonly 'aria-describedby'?: string
  readonly 'aria-invalid'?: true
}

/**
 * Field wiring for a control that does not render Reka's FieldControl (a select trigger, a combobox or
 * picker input): bind the result on its focusable element. Empty outside an NwField.
 */
export function useNwFieldControl(): ComputedRef<NwFieldControlAttrs> {
  const field = injectFieldRootContext(null)
  return computed(() => {
    if (!field) return {}
    const disabled = field.disabled.value === true
    return {
      id: field.getControlId(),
      name: field.name.value,
      disabled: disabled || undefined,
      required: field.required.value === true || undefined,
      'aria-labelledby': field.labelId.value,
      'aria-describedby': field.describedBy.value,
      'aria-invalid': (field.invalid.value && !disabled) || undefined,
    }
  })
}

/**
 * Drops the attributes a control received from NwField's `control` binding. FieldControl applies the
 * same wiring itself and would otherwise list every description id twice.
 */
export function withoutFieldWiring(
  attrs: Readonly<Record<string, unknown>>,
  wiring: NwFieldControlAttrs,
): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(attrs).filter(
      ([key, value]) => !(key in wiring) || wiring[key as keyof NwFieldControlAttrs] !== value,
    ),
  )
}
