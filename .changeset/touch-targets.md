---
"@auradata/tokens": minor
---

On a touch screen every control takes at least 44px, the size Apple and Microsoft ask for: buttons, fields, tabs and menu rows grow, and checkboxes, switches and lone icons answer around themselves without changing their look. With a mouse nothing changes. New tokens `touch-target` and `touch-dense`; an app sets `--touch-target: 0px` to turn it off. Fields also keep their text at 16px there, so iPhones do not zoom into them.
