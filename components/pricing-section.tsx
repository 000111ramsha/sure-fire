"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Calculator, CheckCircle } from "lucide-react"

const pricingData = [
  {
    service: "Repair diagnostic (first 30–45 min)",
    price: "Capped callout",
    description: "Initial assessment and diagnosis",
  },
  {
    service: "Like-for-like combi swap",
    price: "£350–£500",
    description: "Direct replacement of existing combi boiler",
  },
  {
    service: "System → combi conversion",
    price: "£1,000–£1,300",
    description: "Convert system boiler to combi setup",
  },
  {
    service: "Back boiler → combi conversion",
    price: "£1,200–£1,600",
    description: "Replace old back boiler with modern combi",
  },
  {
    service: "Relocation ≤1m",
    price: "+£150–£250",
    description: "Move boiler within 1 meter of current position",
  },
  {
    service: "Annual service",
    price: "£70–£95",
    description: "Full boiler service and safety check",
  },
  {
    service: "Filter clean",
    price: "+£20–£40",
    description: "Additional filter cleaning service",
  },
]

export function PricingSection() {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    postcode: "",
    serviceType: "",
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Estimate request submitted:", formData)
    // Mock submission
    alert("Thank you! We'll call you within 2 hours with your estimate.")
    setIsOpen(false)
    setFormData({ name: "", phone: "", postcode: "", serviceType: "", description: "" })
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <section className="py-16 bg-green-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center space-y-6 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 text-balance">
            Boiler repair shouldn't feel like gambling.
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto text-pretty">
            Our fixed labour menu means you know the cost before we touch a single tool. Parts are transparent. Time is
            guaranteed. Pressure is gone.
          </p>
        </div>

        <Card className="max-w-5xl mx-auto mb-8 border-green-200 shadow-lg">
          <CardHeader className="bg-white">
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Calculator className="h-6 w-6 text-green-600" />
              Fixed Labour Menu
            </CardTitle>
            <CardDescription>Transparent pricing with no hidden surprises</CardDescription>
          </CardHeader>
          <CardContent className="bg-white">
            <Table>
              <TableHeader>
                <TableRow className="border-green-200">
                  <TableHead className="font-semibold text-slate-900">Service</TableHead>
                  <TableHead className="font-semibold text-slate-900">Labour Cost</TableHead>
                  <TableHead className="font-semibold text-slate-900">Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pricingData.map((item, index) => (
                  <TableRow key={index} className="border-green-100">
                    <TableCell className="font-medium text-slate-900">{item.service}</TableCell>
                    <TableCell className="text-green-700 font-semibold">{item.price}</TableCell>
                    <TableCell className="text-slate-600">{item.description}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="bg-green-50 border border-green-200 rounded-lg p-6 max-w-4xl mx-auto mb-8">
          <div className="flex items-start gap-3">
            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-green-800 font-medium mb-2">Our Guarantee</p>
              <p className="text-green-700 text-sm">
                Exact labour confirmed on a quick pre-visit survey call. You approve any changes first, or get a full
                refund. Parts are quoted separately at trade prices with no markup.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg rounded-lg font-semibold"
              >
                Get a quick estimate
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Get Your Quick Estimate</DialogTitle>
                <DialogDescription>
                  Tell us about your heating needs and we'll call you within 2 hours with a precise quote.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="postcode">Postcode</Label>
                  <Input
                    id="postcode"
                    placeholder="ST1, ST2, etc."
                    value={formData.postcode}
                    onChange={(e) => handleInputChange("postcode", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="serviceType">Service Needed</Label>
                  <Input
                    id="serviceType"
                    placeholder="e.g., Boiler repair, Installation, Service"
                    value={formData.serviceType}
                    onChange={(e) => handleInputChange("serviceType", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="description">Brief Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Tell us what's wrong or what you need..."
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    rows={3}
                  />
                </div>
                <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 rounded-lg">
                  Request My Estimate
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  )
}
