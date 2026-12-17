import { parseCode } from './codeLines'

describe('parseCode', () => {
  it('keeps a line without a comment as it is', () => {
    expect(parseCode('let x = 1')).toEqual([{ code: 'let x = 1', comment: null, tone: 'plain' }])
  })

  it('splits a trailing comment off the code', () => {
    const [line] = parseCode('return false // 429')

    expect(line.code).toBe('return false ')
    expect(line.comment).toBe('// 429')
  })

  it('colors a 2xx comment as ok, a 4xx or 5xx comment as error, anything else as plain', () => {
    expect(parseCode('a // 200')[0].tone).toBe('ok')
    expect(parseCode('a // 429')[0].tone).toBe('error')
    expect(parseCode('a // 503')[0].tone).toBe('error')
    expect(parseCode('a // refill first')[0].tone).toBe('plain')
  })

  it('handles a line that is only a comment', () => {
    const [line] = parseCode('// 401 token expired')

    expect(line.code).toBe('')
    expect(line.comment).toBe('// 401 token expired')
    expect(line.tone).toBe('error')
  })

  it('splits only at the first //', () => {
    const [line] = parseCode('go() // 200 see // docs')

    expect(line.comment).toBe('// 200 see // docs')
  })

  it('drops the final newline but keeps blank lines in the middle', () => {
    const lines = parseCode('a\n\nb\n')

    expect(lines.map((l) => l.code)).toEqual(['a', '', 'b'])
  })
})
