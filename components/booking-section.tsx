"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, Mail, Clock, CheckCircle } from "lucide-react"

interface PrefilledService {
  name: string
  deposit: number
}

interface BookingSectionProps {
  prefilledService?: PrefilledService | null
  onBookingSubmit?: () => void
}

export function BookingSection({ prefilledService, onBookingSubmit }: BookingSectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    postcode: "",
    service: "",
    notes: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({
        ...prev,
        service: prefilledService.name.toLowerCase().replace(/\s+/g, ""),
        notes:
          prev.notes +
          (prev.notes ? "\n" : "") +
          `Selected service: ${prefilledService.name} (£${prefilledService.deposit} deposit)`,
      }))
    }
  }, [prefilledService])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required"
    } else if (!/^[\d\s\-+$$$$]{10,}$/.test(formData.mobile.replace(/\s/g, ""))) {
      newErrors.mobile = "Please enter a valid mobile number"
    }

    if (!formData.postcode.trim()) {
      newErrors.postcode = "Postcode is required"
    } else if (!/^ST[1-9]\s?\d[A-Z]{2}$/i.test(formData.postcode.replace(/\s/g, ""))) {
      newErrors.postcode = "We only serve Stoke-on-Trent postcodes (ST1-ST9)"
    }

    if (!formData.service) {
      newErrors.service = "Please select a service"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      console.log("[v0] Booking submitted:", formData)
      if (onBookingSubmit) {
        onBookingSubmit()
      }
      setIsSubmitted(true)

      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({
          name: "",
          mobile: "",
          postcode: "",
          service: "",
          notes: "",
        })
      }, 3000)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  if (isSubmitted) {
    return (
      <section className="py-16 bg-gradient-to-br from-slate-50 to-white" id="booking-section">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Booking Received!</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Thanks for choosing SureFire Heating. We'll call you within 2 hours to confirm your appointment and
              arrange payment.
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-md mx-auto">
              <p className="text-sm text-green-800">
                <strong>Next steps:</strong> Our Gas Safe engineer will contact you shortly to schedule your visit.
              </p>
            </div>
            {prefilledService && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-md mx-auto">
                <p className="text-sm text-green-800">
                  <strong>Service:</strong> {prefilledService.name}
                  <br />
                  <strong>Deposit:</strong> £{prefilledService.deposit} (credited to your total)
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-white" id="booking-section">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">Ready to bring back the heat?</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Get in touch today and we'll have your heating sorted in no time.
          </p>
          {prefilledService && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 max-w-md mx-auto">
              <p className="text-sm text-green-800">
                <strong>Selected:</strong> {prefilledService.name} - £{prefilledService.deposit} deposit
              </p>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <Card className="h-fit bg-white border-slate-200">
            <CardHeader>
              <CardTitle className="text-xl text-slate-900">Get in Touch</CardTitle>
              <CardDescription>Ready to book? Give us a call or fill out the form.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-full">
                  <Phone className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Phone</p>
                  <p className="text-slate-600">01782 XXX XXX</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-full">
                  <Mail className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Email</p>
                  <p className="text-slate-600">bookings@surefire.co.uk</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-full">
                  <Clock className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">Hours</p>
                  <p className="text-slate-600">7am–9pm daily</p>
                </div>
              </div>

              <div className="bg-white border border-green-200 rounded-lg p-4 mt-6">
                <p className="text-sm text-green-800">
                  <strong className="text-green-900">Quick response guarantee:</strong> We'll call you back within 2
                  hours during business hours, or first thing the next morning.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Booking Form */}
          <Card className="bg-white border-slate-200">
            <CardHeader>
              <CardTitle className="text-xl text-slate-900">Book Your Service</CardTitle>
              <CardDescription>Fill out the form below and we'll get back to you quickly.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Your full name"
                    className={errors.name ? "border-red-500" : ""}
                  />
                  {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="mobile">Mobile *</Label>
                  <Input
                    id="mobile"
                    value={formData.mobile}
                    onChange={(e) => handleInputChange("mobile", e.target.value)}
                    placeholder="07XXX XXX XXX"
                    className={errors.mobile ? "border-red-500" : ""}
                  />
                  {errors.mobile && <p className="text-sm text-red-600">{errors.mobile}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="postcode">Postcode *</Label>
                  <Input
                    id="postcode"
                    value={formData.postcode}
                    onChange={(e) => handleInputChange("postcode", e.target.value.toUpperCase())}
                    placeholder="ST1 1AA"
                    className={errors.postcode ? "border-red-500" : ""}
                  />
                  {errors.postcode && <p className="text-sm text-red-600">{errors.postcode}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service">Choose Service *</Label>
                  <Select value={formData.service} onValueChange={(value) => handleInputChange("service", value)}>
                    <SelectTrigger className={errors.service ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="boilerrepair">Boiler Repair</SelectItem>
                      <SelectItem value="boilerinstall">Boiler Install</SelectItem>
                      <SelectItem value="annualservice">Annual Service</SelectItem>
                      <SelectItem value="cp12certificate">CP12 Certificate</SelectItem>
                      <SelectItem value="powerflush">Powerflush</SelectItem>
                      <SelectItem value="breakdowncover">Breakdown Cover</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.service && <p className="text-sm text-red-600">{errors.service}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Brief Issue/Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    placeholder="Tell us about your heating issue or any specific requirements..."
                    rows={3}
                  />
                </div>

                <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white">
                  Book Now
                </Button>
              </form>

              <div className="bg-white border border-green-200 rounded-lg p-4 mt-6">
                <p className="text-sm text-green-800">
                  <strong className="text-green-900">Our guarantee:</strong> Deposit is credited to your total. If we
                  can't assign within 2 hours, we refund automatically. Free reschedule with 24h notice.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
