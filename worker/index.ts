import { Hono } from 'hono'

const app = new Hono<{ Bindings: Env }>()

app.get('/api/health', (c) =>
  c.json({
    ok: true,
    service: 'algorythm-diagnostic',
    time: new Date().toISOString(),
  }),
)

// Temporary route: proves the database connection. Remove once real tables exist.
app.get('/api/db-check', async (c) => {
  const { results } = await c.env.DB.prepare(
    'SELECT id, note, created_at FROM setup_check ORDER BY id DESC LIMIT 5',
  ).all()
  return c.json({ ok: true, rows: results })
})

app.notFound((c) => c.json({ error: 'Not found' }, 404))

export default app