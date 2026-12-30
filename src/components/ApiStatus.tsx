import { useEffect, useState } from 'react'

type Status = 'checking' | 'ok' | 'failed'

const labels: Record<Status, string> = {
  checking: 'Checking the server',
  ok: 'Server connected',
  failed: 'Server not reachable',
}

export default function ApiStatus() {
  const [status, setStatus] = useState<Status>('checking')

  useEffect(() => {
    fetch('/api/health')
      .then((res) => setStatus(res.ok ? 'ok' : 'failed'))
      .catch(() => setStatus('failed'))
  }, [])

  return (
    <div className="mt-12 flex items-center gap-3 border border-ink/15 px-4 py-3">
      <span className={`h-2.5 w-2.5 rounded-full ${status === 'ok' ? 'bg-ink' : 'bg-ink/40'}`} />
      <p className="type-label text-ink/70">{labels[status]}</p>
    </div>
  )
}
