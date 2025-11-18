const util = require('util');

function info(...args) {
  console.log('[INFO]', new Date().toISOString(), util.format(...args));
}
function warn(...args) {
  console.warn('[WARN]', new Date().toISOString(), util.format(...args));
}
function error(...args) {
  console.error('[ERROR]', new Date().toISOString(), util.format(...args));
}

module.exports = { info, warn, error };
