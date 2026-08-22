import React, { useEffect, useRef, useState } from 'react'

function parseValue(value) {
  const valueString = String(value)
  const numberMatch = valueString.match(/[\d.]+/)
  const number = numberMatch ? Number(numberMatch[0]) : 0
  const prefix = valueString.startsWith('₹') ? '₹' : ''
  const suffix = valueString.replace(String(numberMatch?.[0] || ''), '').replace(prefix, '')

  return { number, prefix, suffix }
}

export default function AnimatedStat({ value, duration = 1600 }) {
  const ref = useRef(null)
  const [displayValue, setDisplayValue] = useState('0')
  const hasAnimated = useRef(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const { number, prefix, suffix } = parseValue(value)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return

        hasAnimated.current = true

        const startTime = performance.now()
        const isDecimal = String(number).includes('.') || Number(number) % 1 !== 0

        const animate = (currentTime) => {
          const elapsed = currentTime - startTime
          const progress = Math.min(elapsed / duration, 1)

          const easeOut = 1 - Math.pow(1 - progress, 3)
          const currentNumber = number * easeOut

          const formattedNumber = isDecimal
            ? currentNumber.toFixed(1)
            : Math.round(currentNumber)

          setDisplayValue(`${prefix}${formattedNumber}${suffix}`)

          if (progress < 1) {
            requestAnimationFrame(animate)
          } else {
            setDisplayValue(`${prefix}${number}${suffix}`)
          }
        }

        requestAnimationFrame(animate)
      },
      { threshold: 0.35 }
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [value, duration])

  return <span ref={ref}>{displayValue}</span>
}