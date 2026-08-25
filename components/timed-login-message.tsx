"use client"

import { useEffect, useState } from "react"

interface TimedLoginMessageProps {
  message: string
  isError?: boolean
}

export function TimedLoginMessage({ message, isError = false }: TimedLoginMessageProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setVisible(false), 3500)
    return () => window.clearTimeout(timeoutId)
  }, [])

  if (!visible) return null

  return (
    <div className={`mt-4 rounded-md border p-3 text-sm ${isError
      ? "border-red-200 bg-red-50 text-red-800"
      : "border-green-200 bg-green-50 text-green-800"
    }`}>
      {message}
    </div>
  )
}