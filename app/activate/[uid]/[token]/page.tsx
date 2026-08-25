"use client"

import { useEffect } from "react"
import { API_BASE_URL } from "@/lib/api"

interface ActivationPageProps {
  params: Promise<{ uid: string; token: string }>
}

export default function ActivationPage({ params }: ActivationPageProps) {
  useEffect(() => {
    params.then(({ uid, token }) => {
      window.location.replace(`${API_BASE_URL}/api/accounts/activate/${uid}/${token}/`)
    })
  }, [params])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-secondary px-4 py-12">
      <div className="w-full max-w-sm rounded-xl border border-border bg-card p-8 shadow-sm text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4" />
        <h1 className="text-xl font-bold text-foreground">Activating Account...</h1>
        <p className="mt-2 text-sm text-muted-foreground">Please wait while we activate your account.</p>
      </div>
    </div>
  )
}