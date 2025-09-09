"use client"

import { AlertTriangle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function SafetyBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-red-600 text-white py-2 px-4 text-sm font-medium relative">
      <div className="container mx-auto flex items-center justify-center gap-2">
        <AlertTriangle className="h-4 w-4 flex-shrink-0" />
        <span className="text-center">
          <strong>EMERGENCY:</strong> If you smell gas or suspect CO poisoning, call <strong>0800 111 999</strong>{" "}
          immediately
        </span>
        <Button
          variant="ghost"
          size="sm"
          className="absolute right-2 h-6 w-6 p-0 text-white hover:bg-red-700"
          onClick={() => setIsVisible(false)}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
