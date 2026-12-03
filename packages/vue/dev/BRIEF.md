# Vue component showcase

The Nightwire implementation plan and the shipped CSS components are the design
contract. The showcase is for an integrator comparing reusable states, not a
product dashboard. Reka handles interaction mechanics; this package does not
reimplement its keyboard, focus, or dismissal behavior.

- Primary action: change the preview flavor. Accent is a secondary control.
- Reading order: title and preview controls, family links, component examples.
- Required content: flavor and accent controls; Foundations, Actions, Forms,
  Selection, Datetime, Color, Overlays, and Navigation in that order; and every
  existing specimen, including pending table measurements and portalled toasts.
- Each family lives in its own `showcase/<Family>.vue`. Foundations shows a
  nested provider whose flavor is independent of the page controls.
- Forms and Selection share the routing-zone value; moving the examples does
  not reset that value when the preview flavor or accent changes.
- Left out on purpose: hero metrics, decorative badges, simulated testimonials,
  and animations that don't communicate a component state.

Layout: Vue showcase - keep component groups in reading and focus order on all widths -> stack (https://raw.githubusercontent.com/changeroa/StyleGallery/main/patterns/stacking/stack.md); scroll owner: document; anti-patterns: fixed-width example rows, visual order different from DOM order, nested page scrolling.

| State and decision                | What shows                                                   | Next action              | Requests | Must not show                                    | Leaves by                                |
| --------------------------------- | ------------------------------------------------------------ | ------------------------ | -------- | ------------------------------------------------ | ---------------------------------------- |
| Initial, Nocturne and indigo      | Live examples                                                | Change flavor or accent  | None     | Loading mask                                     | Theme selection                          |
| Preview changed                   | The same examples in the new theme                           | Try a control            | None     | Changed example values                           | Theme selection                          |
| Overlay open                      | Selected control's panel                                     | Select or dismiss        | None     | A second preview layer                           | Selection, Escape or supported dismissal |
| Empty result                      | No matching options                                          | Edit query               | None     | Disabled options presented as selectable matches | Query change                             |
| Unknown, loading, error, disabled | Dedicated static specimens, not inferred from other examples | Return to a live example | None     | Simulated network work                           | Move to another specimen                 |
