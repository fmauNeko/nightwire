// Native behaviors for the plain-HTML component demos. The nw-* classes need none of this; it only
// wires the platform features and the documented state attributes the markup relies on.
export function bindNativeBehaviors() {
  document.addEventListener('click', (event) => {
    const target = event.target
    if (!(target instanceof Element)) return

    // [data-open="#id"] opens a modal <dialog>; [data-close] closes the dialog it sits in.
    const opener = target.closest('[data-open]')
    if (opener) {
      const dialog = document.querySelector(opener.getAttribute('data-open'))
      if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal()
      return
    }
    const closer = target.closest('[data-close]')
    if (closer) {
      closer.closest('dialog')?.close()
      return
    }

    // [data-toggle="#id"] flips aria-expanded on the trigger and data-state on the target, the
    // contract of the navbar collapse region and of collapsible sidenav groups.
    const toggle = target.closest('[data-toggle]')
    if (toggle) {
      const region = document.querySelector(toggle.getAttribute('data-toggle'))
      const open = toggle.getAttribute('aria-expanded') !== 'true'
      toggle.setAttribute('aria-expanded', String(open))
      region?.setAttribute('data-state', open ? 'open' : 'closed')
      return
    }

    // [data-toast="#template"] stamps the template's toast into the region that holds the template;
    // [data-dismiss] plays the toast's exit (data-state="closed") and removes it once it ends.
    const notifier = target.closest('[data-toast]')
    if (notifier) {
      const template = document.querySelector(notifier.getAttribute('data-toast'))
      if (template instanceof HTMLTemplateElement) {
        template.parentElement?.append(template.content.cloneNode(true))
      }
      return
    }
    const toast = target.closest('[data-dismiss]')?.closest('.nw-toast')
    if (toast) {
      toast.setAttribute('data-state', 'closed')
      Promise.all(toast.getAnimations().map((animation) => animation.finished)).then(() =>
        toast.remove(),
      )
    }
  })

  // Range inputs: WebKit and Blink have no progress pseudo-element, so the fill reads
  // --_slider-value. An <output for="id"> mirrors the value.
  const paintSlider = (slider) => {
    const min = Number(slider.min || 0)
    const max = Number(slider.max || 100)
    const percent = ((Number(slider.value) - min) / (max - min)) * 100
    slider.style.setProperty('--_slider-value', `${percent}%`)
    for (const output of document.querySelectorAll('output')) {
      if (output.htmlFor.contains(slider.id)) output.value = slider.value
    }
  }
  for (const slider of document.querySelectorAll('input.nw-slider')) paintSlider(slider)
  document.addEventListener('input', (event) => {
    if (event.target instanceof HTMLInputElement && event.target.matches('.nw-slider'))
      paintSlider(event.target)
  })

  // Tab lists: click and arrow keys move selection (roving tabindex), Home and End jump.
  for (const tabs of document.querySelectorAll('[data-tabs]')) {
    const list = tabs.querySelector('[role="tablist"]')
    if (!list) continue
    const vertical = list.getAttribute('aria-orientation') === 'vertical'
    const enabledTabs = () => [...list.querySelectorAll('[role="tab"]:not(:disabled)')]

    const select = (tab, focus) => {
      for (const item of list.querySelectorAll('[role="tab"]')) {
        const selected = item === tab
        item.setAttribute('aria-selected', String(selected))
        item.tabIndex = selected ? 0 : -1
        const panel = document.getElementById(item.getAttribute('aria-controls'))
        if (panel) panel.hidden = !selected
      }
      if (focus) tab.focus()
    }

    list.addEventListener('click', (event) => {
      const tab = event.target instanceof Element ? event.target.closest('[role="tab"]') : null
      if (tab && !tab.disabled) select(tab, false)
    })

    list.addEventListener('keydown', (event) => {
      const all = enabledTabs()
      const index = all.indexOf(document.activeElement)
      if (index < 0) return
      const previousKey = vertical ? 'ArrowUp' : 'ArrowLeft'
      const nextKey = vertical ? 'ArrowDown' : 'ArrowRight'
      let next
      if (event.key === nextKey) next = all[(index + 1) % all.length]
      else if (event.key === previousKey) next = all[(index - 1 + all.length) % all.length]
      else if (event.key === 'Home') next = all[0]
      else if (event.key === 'End') next = all[all.length - 1]
      if (!next) return
      event.preventDefault()
      select(next, true)
    })
  }

  // The indeterminate state of a checkbox has no attribute; it is a DOM property.
  for (const box of document.querySelectorAll('[data-indeterminate]')) box.indeterminate = true
}
