"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Is the deposit extra?",
    answer: "No. It's part of your total price.",
  },
  {
    question: "What if you can't find an engineer?",
    answer: "We auto-refund within 2 hours.",
  },
  {
    question: "Are you Gas Safe?",
    answer: "Yes. All engineers carry valid Gas Safe ID.",
  },
  {
    question: "Do you offer finance?",
    answer: "Yes—spread the cost on installs (ask on booking).",
  },
  {
    question: "Can I reschedule?",
    answer: "Free with 24h notice.",
  },
  {
    question: "Emergency gas smell?",
    answer: "Call 0800 111 999 immediately.",
  },
]

export function FaqsSection() {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 text-center mb-12">FAQs</h2>
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-white border border-slate-200 rounded-lg px-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <AccordionTrigger className="text-left font-semibold text-slate-900 hover:text-green-600 transition-colors py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-slate-700 pb-6 text-base leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
