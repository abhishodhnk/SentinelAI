const DEFAULT_API_URL = 'http://127.0.0.1:8000'

export function getApiUrl() {
  return import.meta.env.VITE_API_URL || DEFAULT_API_URL
}

export async function getJson(path) {
  const resp = await fetch(`${getApiUrl()}${path}`)
  const text = await resp.text()
  const data = text ? JSON.parse(text) : null
  if (!resp.ok) {
    const msg = data?.detail ? JSON.stringify(data.detail) : text
    throw new Error(`HTTP ${resp.status}: ${msg}`)
  }
  return data
}

export async function postJson(path, body) {
  const resp = await fetch(`${getApiUrl()}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })

  const text = await resp.text()
  const data = text ? JSON.parse(text) : null

  if (!resp.ok) {
    const msg = data?.detail ? JSON.stringify(data.detail) : text
    throw new Error(`HTTP ${resp.status}: ${msg}`)
  }

  return data
}

export async function deleteJson(path) {
  const resp = await fetch(`${getApiUrl()}${path}`, { method: 'DELETE' })
  if (!resp.ok) {
    const text = await resp.text()
    throw new Error(`HTTP ${resp.status}: ${text}`)
  }
}
