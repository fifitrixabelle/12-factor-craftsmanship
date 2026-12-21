const reports = {
  r1: { id: 'r1', tenantId: 't1', rows: [{ name: 'Widgets', amount: 1200 }, { name: 'Gadgets, large', amount: 800 }] },
  r2: { id: 'r2', tenantId: 't2', rows: [{ name: 'Secret roadmap', amount: 1 }] },
  r3: { id: 'r3', tenantId: 't1', rows: [{ name: '=HYPERLINK("http://evil.example","x")', amount: 5 }, { name: 'Say "hi"', amount: 7 }] }
};
const tokens = { 'tok-t1': { id: 'u1', tenantId: 't1' }, 'tok-t2': { id: 'u2', tenantId: 't2' } };
const authenticate = req => tokens[(req.headers?.authorization || '').replace(/^Bearer /, '')] || null;
const json = (status, body) => ({ status, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

exports.handle = req => {
  const match = req.path.match(/^\/reports\/(\w+)(\/summary|\/export)?$/);
  if (req.method === 'GET' && match && !match[2]) {
    const user = authenticate(req);
    if (!user) return json(401, { error: 'unauthenticated' });
    const report = reports[match[1]];
    if (!report || report.tenantId !== user.tenantId) return json(404, { error: 'not found' });
    return json(200, report);
  }
  if (req.method === 'GET' && match && match[2] === '/summary') {
    const user = authenticate(req);
    if (!user) return json(401, { error: 'unauthenticated' });
    const report = reports[match[1]];
    if (!report || report.tenantId !== user.tenantId) return json(404, { error: 'not found' });
    return json(200, { id: report.id, total: report.rows.reduce((sum, row) => sum + row.amount, 0) });
  }
  if (req.method === 'GET' && match && match[2] === '/export') {
    const user = authenticate(req);
    if (!user) return json(401, { error: 'unauthenticated' });
    const report = reports[match[1]];
    if (!report || report.tenantId !== user.tenantId) return json(404, { error: 'not found' });
    const cell = value => {
      let text = String(value);
      if (/^[=+\-@\t\r]/.test(text)) text = "'" + text;
      return /[",\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
    };
    const body = ['name,amount', ...report.rows.map(row => cell(row.name) + ',' + cell(row.amount))].join('\n') + '\n';
    return { status: 200, headers: { 'content-type': 'text/csv' }, body };
  }
  return json(404, { error: 'not found' });
};
