"use client"

import { Button } from "@/components/ui/button"
import { Phone, Calendar } from "lucide-react"

interface MobileCTABarProps {
  onBookNow: () => void
}

export function MobileCTABar({ onBookNow }: MobileCTABarProps) {
  const handleCallNow = () => {
    window.location.href = "tel:01782XXXXXX"
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-50 md:hidden">
      <div className="flex gap-3">
        <Button
          onClick={handleCallNow}
          variant="outline"
          className="flex-1 h-12 text-base font-semibold bg-transparent"
        >
          <Phone className="h-5 w-5 mr-2" />
          Call Now
        </Button>
        <Button onClick={onBookNow} className="flex-1 h-12 text-base font-semibold bg-green-600 hover:bg-green-700">
          <Calendar className="h-5 w-5 mr-2" />
          Book Now
        </Button>
      </div>
    </div>
  )
}
