// Vendored copy of tar-lite 0.4.1. Pinned on purpose; see README.md in this directory.
var parse = function(b){var out=[],i=0;while(i<b.length&&b[i]!==0){var n=b.toString('utf8',i,i+100).replace(/\0.*$/,'');var s=parseInt(b.toString('utf8',i+124,i+135),8);out.push({name:n,data:b.slice(i+512,i+512+s)});i+=512+Math.ceil(s/512)*512}return out}
exports.parse = parse
