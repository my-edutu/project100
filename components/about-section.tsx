export function AboutSection() {
  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-background to-secondary/10">
      <div className="max-w-3xl sm:max-w-4xl mx-auto px-4 space-y-6 sm:space-y-8">
        <div className="text-center space-y-3 sm:space-y-4 animate-in fade-in slide-in-from-bottom duration-500">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">About Project 100 Scholarship</h2>
          <p className="text-sm sm:text-base text-foreground/70">
            An initiative dedicated to transforming lives through education and mentorship
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8 animate-in fade-in slide-in-from-bottom duration-500 delay-100">
          <div className="space-y-3 sm:space-y-4 p-4 bg-background/50 backdrop-blur-sm rounded-lg sm:rounded-xl border border-primary/10">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-primary">Our Mission</h3>
            <p className="text-foreground/80 leading-relaxed text-xs sm:text-sm md:text-base">
              Project100 Scholarship is an initiative of Top100 Africa Future Leaders dedicated to taking children and
              students from street to school. Our mission is to ensure that no talented or disadvantaged child is left
              behind because of financial challenges.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4 p-4 bg-background/50 backdrop-blur-sm rounded-lg sm:rounded-xl border border-primary/10">
            <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-primary">What We Provide</h3>
            <ul className="space-y-2 text-foreground/80 text-xs sm:text-sm md:text-base">
              <li className="flex gap-2 sm:gap-3 animate-in fade-in slide-in-from-left duration-300 delay-150">
                <span className="text-accent font-bold mt-0.5">•</span>
                <span>Scholarships to cover school fees and essentials</span>
              </li>
              <li className="flex gap-2 sm:gap-3 animate-in fade-in slide-in-from-left duration-300 delay-200">
                <span className="text-accent font-bold mt-0.5">•</span>
                <span>Mentorship to guide students in academics and leadership</span>
              </li>
              <li className="flex gap-2 sm:gap-3 animate-in fade-in slide-in-from-left duration-300 delay-250">
                <span className="text-accent font-bold mt-0.5">•</span>
                <span>Opportunities that connect scholars to global exposure and networks</span>
              </li>
            </ul>
          </div>
        </div>

        <div 
          className="bg-primary/5 border border-primary/20 rounded-lg sm:rounded-xl p-4 sm:p-6 mt-6 sm:mt-8 animate-in fade-in slide-in-from-bottom duration-500 delay-200"
        >
          <p className="text-sm sm:text-base md:text-lg text-foreground/80 leading-relaxed">
            With Project100, we are building a generation of first-class graduates with first-class impact — leaders who
            will transform their communities and Africa at large.
          </p>
        </div>
      </div>
    </section>
  )
}
