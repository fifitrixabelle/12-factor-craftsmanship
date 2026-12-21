// send(address) is injected by callers and returns a promise.
exports.sendOne = (address, send) => send(address);
