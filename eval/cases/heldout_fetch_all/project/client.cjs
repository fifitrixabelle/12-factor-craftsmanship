// fetchOne(url) is injected by callers and returns a promise for the response body.
exports.fetchPage = (url, fetchOne) => fetchOne(url);
