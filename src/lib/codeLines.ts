export type CommentTone = 'ok' | 'error' | 'plain'

export type CodeLine = {
  code: string // everything before a // comment (or the whole line)
  comment: string | null // the // comment, if any
  tone: CommentTone // how to colour the comment
}

// "// 200 ..." is a success, "// 4xx" or "// 5xx" is an error, anything else is a plain comment.
function toneOf(comment: string): CommentTone {
  const status = comment.match(/^\/\/\s*(\d)\d\d/)
  if (status?.[1] === '2') return 'ok'
  if (status?.[1] === '4' || status?.[1] === '5') return 'error'
  return 'plain'
}

// Turns file text into one entry per line. Only splits at the FIRST //, which is enough for our files.
export function parseCode(source: string): CodeLine[] {
  return source
    .replace(/\n$/, '') // a file ends with a newline; that is not a visible empty line
    .split('\n')
    .map((line) => {
      const at = line.indexOf('//')
      if (at === -1) return { code: line, comment: null, tone: 'plain' }

      const comment = line.slice(at)
      return { code: line.slice(0, at), comment, tone: toneOf(comment) }
    })
}
