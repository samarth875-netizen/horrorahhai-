// groq sometimes answers with curly quotes and those weird invisible spaces.
// if somebody pokes at the system prompt it also goes all "sorry, i can't comply"
// and the ghost dies. tidy it up before it reaches the lcd.

const REFUSALS = [
  /^i(?:'m| am) sorry,? but i can(?:'t|not) comply/i,
  /^sorry,? but i can(?:'t|not) /i,
  /^as an ai language model/i,
  /^i cannot provide/i
]

const FALLBACK = "Nice try. Big teach doesn't hand out the lesson plan. Ask me something real."

function tidyAnswer(text) {
  if (typeof text !== 'string') return ''

  const clean = text
    .replace(/[\u00a0\u202f\u2009\u2002]/g, ' ')
    .replace(/[\u2010\u2011\u2012\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\s{2,}/g, ' ')
    .trim()

  // lb means the model is reading its own instructions back. don't do that.
  if (REFUSALS.some(pattern => pattern.test(clean))) return FALLBACK
  return clean
}

module.exports = { tidyAnswer, FALLBACK }
