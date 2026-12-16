# Changelog

## v1.0.0 (2026-11-22)

- First release of the free Poptin GTM listener (checked against Poptin's live pixel.js, November 2026).
- Fires `poptin_popup` on Poptin's own DOM events: view, submit, close and coupon copy, with popup ID, name and type.
- Never defines poptinVisible, onpoptinSubmit or onpoptinClose, so Poptin keeps reporting closes to its dashboard.
- Skips bots that fill Poptin's hidden spam field. One push per action, also when the tag fires twice.
- Never sends what people typed.
