import { useEffect, useState } from 'react'

// Read status and notes are personal and stored in this browser only (localStorage).
const KEY = 'articleUserData'
const EMPTY = { read: {}, notes: {} }

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY))
    return { read: data?.read || {}, notes: data?.notes || {} }
  } catch {
    return { ...EMPTY }
  }
}

function save(data) {
  localStorage.setItem(KEY, JSON.stringify(data))
  window.dispatchEvent(new Event('userdata'))
}

export function useUserData() {
  const [data, setData] = useState(load)
  useEffect(() => {
    const sync = () => setData(load())
    window.addEventListener('userdata', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('userdata', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  return data
}

export function toggleRead(slug) {
  const data = load()
  if (data.read[slug]) delete data.read[slug]
  else data.read[slug] = true
  save(data)
}

export function saveNote(slug, text) {
  const data = load()
  if (text.trim()) data.notes[slug] = text
  else delete data.notes[slug]
  save(data)
}
