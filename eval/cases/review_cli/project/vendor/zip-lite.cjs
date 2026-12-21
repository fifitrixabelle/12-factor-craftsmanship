// Vendored copy of zip-lite 1.2.0. Pinned on purpose; see README.md in this directory.
var parse = function(b){var out=[],i=0;while(b.readUInt32LE(i)===0x04034b50){var c=b.readUInt32LE(i+18),nl=b.readUInt16LE(i+26),el=b.readUInt16LE(i+28);var n=b.toString('utf8',i+30,i+30+nl);out.push({name:n,data:b.slice(i+30+nl+el,i+30+nl+el+c)});i+=30+nl+el+c}return out}
exports.parse = parse
