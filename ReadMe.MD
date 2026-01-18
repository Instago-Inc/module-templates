# module/templates - V8 module

Templates is a tiny helper for reusing short text snippets across workflows. It focuses on simple `{name}`-style placeholders so you can keep content readable and easy to update.

It can also persist templates between runs, which is handy for small libraries of prompts or messages. Learn more at https://instago.ai.

## Technical reference

Exports
- `save(name, content, opts)` -> `Promise<path>`
- `load(name, params?, opts?)` -> `Promise<{ text, path }>`
- `render(content, params?)` -> `string`

Usage
- `render` replaces `{key}` placeholders with values from `params`; unresolved placeholders remain as `{key}`.
- `save` stores plain text under `<name>.txt` and returns the stored path.
- `load` reads `<name>.txt`, applies `render`, and returns `{ text, path }`.

Configuration
- No required or optional env keys in `env.json`.

Examples
```js
const templates = require('templates@latest');

const text = templates.render('Hello {name}', { name: 'Ada' });
```

```js
const templates = require('templates@latest');

await templates.save('welcome', 'Hi {name}!');
const { text } = await templates.load('welcome', { name: 'Sam' });
```
