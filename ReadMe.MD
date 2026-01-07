# @instago/templates

Simple text/HTML templating with `{var}` placeholders and optional storage persistence. Load inline content or files, replace placeholders, and reuse defaults across runs.

- Version: 1.0.0
- Entry: index.js
- Exports: `{ render }`
- Dependencies: `b64@1.0.0`, `sys.storage.get` (for reading/writing templates)

## API
- `render(spec)` – returns `{ subject?, text?, html?, from? }` after replacing placeholders with `spec.vars`.
  - Supports inline `subject/text/html/from` or `name`/paths; can persist defaults to storage.

## Example
```js
const templates = require('templates@1.0.0');

const rendered = await templates.render({
  name: 'welcome',          // reads welcome.txt if present
  vars: { user: { name: 'Jane' } },
  defaults: { text: 'Hello {user.name}' }
});
```

## Notes
- Placeholders use dot paths (e.g., `{user.name}`); unresolved placeholders remain unchanged.
- Requires module storage when reading/writing template files; pass `workflow: true` to opt out.
