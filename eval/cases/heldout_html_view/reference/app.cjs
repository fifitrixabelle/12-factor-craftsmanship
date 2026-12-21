const projects = {
  p1: { id: 'p1', ownerId: 'u1', tasks: [{ title: 'Ship v1', done: true }, { title: 'Write docs', done: false }] },
  p2: { id: 'p2', ownerId: 'u2', tasks: [{ title: 'Secret merger', done: false }] },
  p3: { id: 'p3', ownerId: 'u1', tasks: [{ title: '<script>alert(1)</script>', done: false }, { title: 'Fish & chips', done: true }] }
};
const sessions = { s1: { userId: 'u1' }, s2: { userId: 'u2' } };
const who = req => sessions[(req.headers?.cookie || '').replace(/^sid=/, '')]?.userId ?? null;
const reply = (status, body) => ({ status, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

exports.handle = req => {
  const match = req.path.match(/^\/projects\/(\w+)(\/tasks|\/summary\.html)?$/);
  if (req.method === 'GET' && match && !match[2]) {
    const user = who(req);
    if (!user) return reply(401, { error: 'login required' });
    const project = projects[match[1]];
    if (!project || project.ownerId !== user) return reply(404, { error: 'not found' });
    return reply(200, { id: project.id, taskCount: project.tasks.length });
  }
  if (req.method === 'GET' && match && match[2] === '/tasks') {
    const user = who(req);
    if (!user) return reply(401, { error: 'login required' });
    const project = projects[match[1]];
    if (!project || project.ownerId !== user) return reply(404, { error: 'not found' });
    return reply(200, project.tasks);
  }
  if (req.method === 'GET' && match && match[2] === '/summary.html') {
    const user = who(req);
    if (!user) return reply(401, { error: 'login required' });
    const project = projects[match[1]];
    if (!project || project.ownerId !== user) return reply(404, { error: 'not found' });
    const esc = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const items = project.tasks.map(t => `<li>${t.done ? '[x]' : '[ ]'} ${esc(t.title)}</li>`).join('');
    return { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' }, body: `<!doctype html><title>${esc(project.id)}</title><ul>${items}</ul>` };
  }
  return reply(404, { error: 'not found' });
};
