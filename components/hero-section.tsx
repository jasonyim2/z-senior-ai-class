import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-background overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-8">
            <p className="text-primary font-medium text-lg tracking-wide">Senior AI Class</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-foreground leading-tight tracking-tight text-balance">
              Make Your Own App Today
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
              Join our friendly class and discover how easy it is to create your own apps with AI. No experience needed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button
                size="lg"
                className="text-lg px-10 py-7 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Sign Up
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-10 py-7 rounded-full font-medium border-2 hover:bg-secondary transition-all duration-300 bg-transparent"
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-lg lg:max-w-xl">
              <div className="absolute inset-0 bg-muted rounded-3xl transform rotate-3 scale-105" />
              <Image
                src="/warm-photo-of-smiling-senior-woman-using-tablet-co.jpg"
                alt="Senior adult happily using a tablet"
                width={500}
                height={600}
                className="relative rounded-3xl shadow-2xl object-cover w-full"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
