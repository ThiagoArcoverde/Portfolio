// Browsers can block storage. The site then works normally, without remembering choices.
export function readPreference(key) {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function savePreference(key, value) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Nothing to do: the choice lasts until the page is closed.
  }
}
