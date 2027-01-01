/** The plain text of a step, in the order it is read. The words in it link to their explanation: see LinkedText.jsx. */

/** A text and the web addresses in it, in turn. */
export const lineParts = (text) =>
  String(text ?? '')
    .split(/(https?:\/\/[^\s]+)/g)
    .filter(Boolean)

/** Of a text from Sanity: no headings, and no words that are bold or a link there. */
export const blockLines = (blocks) =>
  blocks
    .filter((block) => block._type === 'block' && !/^h[1-6]$/.test(block.style ?? ''))
    .flatMap((block) => block.children ?? [])
    .filter((span) => typeof span.text === 'string' && !span.marks?.length)
    .flatMap((span) => span.text.split('\n'))

const guideLines = (sections = []) => sections.flatMap(({ lines }) => lines)

export function stepTexts({ step, howTo = null, whatToBring = '', toDo = [], warnings = [], tips = [], background = [] }) {
  const parts = (lines) => lines.flatMap(lineParts)
  return [
    ...parts([step.summary]),
    ...(howTo?.kind === 'text' ? parts(howTo.text.split(/\n\n+/)) : []),
    ...blockLines(toDo),
    ...parts(step.guide?.toDo ?? []),
    ...parts([whatToBring, ...warnings, ...tips]),
    ...(step.guide ? parts(guideLines(step.guide.background)) : blockLines(background)),
  ].filter((text) => text.trim())
}
