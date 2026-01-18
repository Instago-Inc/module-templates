(function () {
  // Simple persistent templates helper for hgi-v8
  // Exposes:
  //   save(name, content) -> persist template text
  //   load(name, params?) -> text with {vars} substituted
  //   render(content, params?) -> substitute without persistence
  const b64 = require('b64@latest');
  const log = require('log@latest').create('templates');

  function render(content, params = {}) {
    if (!content) return '';
    return String(content).replace(/\{([^}]+)\}/g, (_, k) => {
      const key = String(k || '').trim();
      if (key in params) return params[key];
      return `{${key}}`;
    });
  }

  async function save(name, content, opts) {
    const storage = sys.storage.get('templates', opts);
    const fname = `${String(name || 'default')}.txt`;
    await storage.save({ path: fname, dataBase64: b64.encodeAscii(String(content || '')) });
    log.info('saved', fname);
    return fname;
  }

  async function load(name, params, opts) {
    const storage = sys.storage.get('templates', opts);
    const fname = `${String(name || 'default')}.txt`;
    const res = await storage.read({ path: fname });
    const raw = res && res.dataBase64 ? b64.decodeAscii(res.dataBase64) : '';
    const text = render(raw, params || {});
    return { text, path: fname };
  }

  module.exports = { save, load, render };
})();
