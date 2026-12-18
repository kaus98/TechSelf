// Runs a solution in the playground worker and resolves with its test results.
// Only one run at a time: the caller disables the Run button while a run is in progress.
let worker = null
let pyReady = false

export function runCode({ lang, code, spec, onStatus }) {
  const limit = lang === 'python' ? (pyReady ? 15000 : 120000) : 5000
  return new Promise(resolve => {
    worker ??= new Worker('playground-worker.js')
    const w = worker
    const stop = message => {
      clearTimeout(timer)
      w.terminate()
      worker = null
      pyReady = false
      resolve({ error: message })
    }
    const timer = setTimeout(() => stop(`Stopped after ${limit / 1000}s. Check for an infinite loop.`), limit)
    w.onmessage = ({ data }) => {
      if (data.status) {
        if (data.status === 'ready') pyReady = true
        onStatus?.(data.status)
        return
      }
      clearTimeout(timer)
      resolve(data)
    }
    w.onerror = e => stop(e.message || 'The playground worker failed to start.')
    w.postMessage({ lang, code, spec })
  })
}
