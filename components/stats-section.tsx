export function StatsSection() {
  const stats = [
    { number: "100+", label: "Target Scholarships" },
    { number: "7000+", label: "Education Sensitization" },
    { number: "30+", label: "Project Managers" },
    { number: "4", label: "Countries" },
  ]

  return (
    <section className="py-12 md:py-16 bg-gradient-to-r from-primary/5 via-transparent to-accent/5">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8 sm:mb-10 md:mb-12 animate-in fade-in slide-in-from-bottom duration-500">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">Our Impact</h2>
          <p className="text-sm sm:text-base text-foreground/70 mt-2 sm:mt-3">Transforming lives through education and opportunity</p>
        </div>

        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-b from-card/80 to-background/50 border border-primary/15 shadow-sm rounded-xl p-5 text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.03] animate-in fade-in slide-in-from-bottom duration-500 backdrop-blur-sm"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <div className="w-4 h-4 rounded-full bg-primary animate-pulse"></div>
                </div>
                <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2 animate-in zoom-in duration-500">
                  {stat.number}
                </p>
                <p className="text-xs sm:text-sm md:text-base text-foreground/80 font-medium leading-tight">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="md:hidden flex overflow-x-auto pb-3 -mx-3 px-3 scrollbar-hide space-x-3">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex-shrink-0 bg-gradient-to-b from-card/80 to-background/50 border border-primary/15 shadow-sm rounded-xl p-4 min-w-[100px] text-center transition-all duration-300 hover:shadow-lg hover:scale-[1.03] animate-in fade-in slide-in-from-bottom duration-500 backdrop-blur-sm"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
                </div>
                <p className="text-lg sm:text-xl md:text-2xl font-bold text-primary mb-0.5 animate-in zoom-in duration-500">
                  {stat.number}
                </p>
                <p className="text-[0.6rem] sm:text-xs md:text-sm text-foreground/80 font-medium leading-tight break-words">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
