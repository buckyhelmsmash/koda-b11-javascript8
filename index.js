function manualToLowerCase(text) {
  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  const lower = "abcdefghijklmnopqrstuvwxyz"


  let result = ''

  for (let i = 0; i < text.length; i++) {
    let char = text[i]

    for (let j = 0; j < 26; j++) {
      if (char === upper[j]) {
        char = lower[j]
        break
      }
    }
    result += char
  }

  return result
}


const thenFetchManual = await fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(data => data.map(d => manualToLowerCase(d.email)))
  .catch(e => console.log("Error Fetching using then", e))

console.log("then way with manual lowercase",  thenFetchManual)

const tryFetchManual = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users")
    const data = await res.json()
    return data.map(d => manualToLowerCase(d.email))
  } catch (e) {
    console.log("Error Fetching using try", e)
  }
}

console.log("try way with manual lowercase", await tryFetchManual())

const thenFetch = await fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(data => data.map(d => d.email.toLowerCase()))
  .catch(e => console.log("Error Fetching using then", e))

console.log("then way with built-in lowercase",  thenFetch)

const tryFetch = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users")
    const data = await res.json()
    return data.map(d => d.email.toLowerCase())
  } catch (e) {
    console.log("Error Fetching using try", e)
  }
}

console.log("try way with built-in lowercase", await tryFetch())
