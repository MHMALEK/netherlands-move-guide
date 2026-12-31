import { useEffect, useState } from 'react'

const synth = typeof window === 'undefined' ? null : window.speechSynthesis

/** Only a voice that is on the device itself: with an online voice the sentence, and a name in it, would leave it. */
const dutchVoice = () =>
  synth?.getVoices().find((voice) => voice.localService && /^nl[-_]NL/i.test(voice.lang)) ??
  synth?.getVoices().find((voice) => voice.localService && /^nl/i.test(voice.lang)) ??
  null

/** Reads a Dutch sentence aloud, or null when this device has no Dutch voice. */
export function useDutchVoice() {
  const [voice, setVoice] = useState(null)

  useEffect(() => {
    if (!synth) return undefined
    // Browsers find their voices a moment after the page opens.
    const update = () => setVoice(dutchVoice())
    update()
    synth.addEventListener?.('voiceschanged', update)
    return () => {
      synth.removeEventListener?.('voiceschanged', update)
      synth.cancel()
    }
  }, [])

  if (!voice) return null
  return (text) => {
    const speech = new SpeechSynthesisUtterance(text)
    speech.voice = voice
    speech.lang = voice.lang
    speech.rate = 0.85
    synth.cancel()
    synth.speak(speech)
  }
}
