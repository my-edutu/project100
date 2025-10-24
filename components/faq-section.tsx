"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: "What is Project 100 Scholarship?",
      answer:
        "Project 100 Scholarship is an initiative dedicated to taking children and students from street to school. We provide scholarships, mentorship, and opportunities to ensure no talented child is left behind due to financial challenges.",
    },
    {
      question: "How do I retrieve my appointment letter?",
      answer:
        "Simply enter your full name in the search bar above and click 'Search Certificate'. If your name is in our system, your appointment letter will be displayed and ready for download.",
    },
    {
      question: "What are the responsibilities of a Project Manager?",
      answer:
        "Project Managers play a crucial role in identifying scholars, coordinating mentorship programs, and ensuring the success of our scholarship initiatives in their regions.",
    },
    {
      question: "How can I become a Project Manager?",
      answer:
        "To become a Project Manager, you must demonstrate commitment to our mission, have strong leadership skills, and be willing to dedicate time to supporting our scholars. Contact our team for more information.",
    },
    {
      question: "What support do Project Managers receive?",
      answer:
        "Project Managers receive comprehensive training, ongoing mentorship, access to resources, and a network of fellow managers. We also provide regular updates and opportunities for professional development.",
    },
    {
      question: "How can I contact Project 100 Scholarship?",
      answer:
        "You can reach us through our website, email, or social media channels. Our team is available to answer any questions about the scholarship program or project management opportunities.",
    },
  ]

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="max-w-2xl sm:max-w-3xl mx-auto px-4">
        <div className="text-center mb-8 sm:mb-10 animate-in fade-in slide-in-from-bottom duration-500">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">Frequently Asked Questions</h2>
          <p className="text-sm sm:text-base text-foreground/70 mt-3">Find answers to common questions about Project 100</p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-primary/20 rounded-lg sm:rounded-xl overflow-hidden hover:border-primary/40 transition-colors bg-card/30 backdrop-blur-sm animate-in fade-in slide-in-from-bottom duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between bg-card/50 hover:bg-secondary/30 transition-colors text-left"
              >
                <span className="font-medium text-foreground text-sm sm:text-base">{faq.question}</span>
                <ChevronDown
                  className={`h-4 w-4 sm:h-5 sm:w-5 text-primary transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-4 sm:px-5 py-3 bg-secondary/10 border-t border-primary/20 animate-in fade-in duration-300">
                  <p className="text-foreground/80 leading-relaxed text-xs sm:text-sm">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
