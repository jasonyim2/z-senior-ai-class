import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="bg-card rounded-3xl p-12 lg:p-16 text-center max-w-4xl mx-auto border border-border/50 shadow-sm">
          <h2 className="text-3xl lg:text-4xl font-semibold text-foreground mb-6 tracking-tight text-balance">
            Ready to Create Something Amazing?
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Join hundreds of seniors who have already discovered the joy of building their own apps. Your journey starts
            here.
          </p>
          <Button
            size="lg"
            className="text-lg px-12 py-7 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Sign Up for Free
          </Button>
        </div>
      </div>
    </section>
  )
}
