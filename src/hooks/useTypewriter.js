import { useState, useEffect } from 'react'

export function useTypewriter(texts, { speed = 80, deleteSpeed = 50, delay = 2200 } = {}) {
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    const currentText = texts[textIndex]

    if (isPaused) {
      const t = setTimeout(() => {
        setIsPaused(false)
        setIsDeleting(true)
      }, delay)
      return () => clearTimeout(t)
    }

    if (!isDeleting && displayText === currentText) {
      setIsPaused(true)
      return
    }

    if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setTextIndex(prev => (prev + 1) % texts.length)
      return
    }

    const t = setTimeout(() => {
      setDisplayText(isDeleting
        ? currentText.slice(0, displayText.length - 1)
        : currentText.slice(0, displayText.length + 1)
      )
    }, isDeleting ? deleteSpeed : speed)

    return () => clearTimeout(t)
  }, [displayText, isDeleting, isPaused, textIndex, texts, speed, deleteSpeed, delay])

  return displayText
}
