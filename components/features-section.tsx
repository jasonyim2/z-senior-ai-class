import { Sparkles, Users, Heart } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "AI Made Simple",
    description: "Learn to use AI tools in plain language. We explain everything step-by-step.",
  },
  {
    icon: Users,
    title: "Supportive Community",
    description: "Join a welcoming group of learners. Ask questions and share your progress.",
  },
  {
    icon: Heart,
    title: "At Your Own Pace",
    description: "No rush, no pressure. Take all the time you need to feel comfortable.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-semibold text-foreground mb-4 tracking-tight">
            Why Join Our Class?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We've designed every aspect of this course with you in mind.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-background rounded-2xl p-8 lg:p-10 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl lg:text-2xl font-semibold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
