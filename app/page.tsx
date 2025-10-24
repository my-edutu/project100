import { CertificateSearch } from "@/components/certificate-search"
import { AboutSection } from "@/components/about-section"
import { StatsSection } from "@/components/stats-section"
import { FAQSection } from "@/components/faq-section"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-8 sm:py-12 md:py-16 lg:py-24 xl:py-32 bg-gradient-to-br from-primary/10 via-background to-accent/10 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="animated-bg-blob-1 absolute top-10 right-5 w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-accent/20 rounded-full blur-3xl"></div>
          <div className="animated-bg-blob-2 absolute bottom-10 left-5 w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-primary/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-8">
          <div className="space-y-2 sm:space-y-3 md:space-y-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary leading-tight">
              Congratulations!
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-foreground/90 font-semibold max-w-3xl mx-auto">
              You have been appointed as a Project Manager for Project 100 Scholarship
            </p>
          </div>

          <p className="text-sm sm:text-base md:text-lg text-foreground/80 max-w-2xl mx-auto leading-relaxed">
            Your dedication to transforming lives through education has been recognized. Retrieve your official
            appointment letter and certificate below.
          </p>

          <div className="pt-4 sm:pt-6 md:pt-8">
            <CertificateSearch />
          </div>
        </div>
      </section>

      {/* About Section */}
      <AboutSection />

      {/* Stats Section */}
      <StatsSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Footer */}
      <footer className="bg-primary/5 border-t border-primary/20 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-foreground/70 text-xs sm:text-sm md:text-base">
            © 2025 Project 100 Scholarship. All rights reserved. | Transforming lives through education and opportunity.
          </p>
        </div>
      </footer>
    </div>
  )
}
