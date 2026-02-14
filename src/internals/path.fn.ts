// Get the directory name of the current module to create URL path for controller
export function GetBasePath() {
  let errorStack = new Error().stack

  if (errorStack && process.platform === "win32") {
    errorStack = errorStack.replace(/\\/g, "/")
  }

  if (!errorStack) throw "Cannot utilize controller"

  const errorLine = errorStack
    .split("\n")
    .find((line) => line.includes("/app/"))

  if (!errorLine) throw "Cannot utilize controller"

  const fileInfo = errorLine.match(/\/app(.*?)(?=\/route\.ts|\/route\.js)/)?.[1]
  if (!fileInfo) throw "Cannot utilize controller"

  return fileInfo
}

// Format path to be used in routing and for path-to-regexp
export function FormatPath(path: string) {
  const parts = path.split("/")
  const result: string[] = []

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i]

    if (i === 0 && part === "") {
      result.push("")
      continue
    }

    if (part.startsWith("[[...") && part.endsWith("]]")) {
      const name = part.slice(5, -2)
      result[result.length - 1] += `{/*${name}}`
      continue
    }

    if (part.startsWith("[...") && part.endsWith("]")) {
      const name = part.slice(4, -1)
      result.push(`*${name}`)
      continue
    }

    if (part.startsWith("[") && part.endsWith("]")) {
      const name = part.slice(1, -1)
      result.push(`:${name}`)
      continue
    }

    result.push(part)
  }

  return result.join("/")
}

export function IsUsingDynamicPathCorrectly(path: string) {
  const parts = path.split("/")
  const lastPart = parts[parts.length - 1]

  if (lastPart.startsWith("[[...") && lastPart.endsWith("]]")) {
    return true
  }

  return false
}
