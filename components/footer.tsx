export function Footer() {
  return (
    <footer className="py-12 bg-secondary/30 border-t border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-xl font-semibold text-foreground">Senior AI Class</p>
            <p className="text-muted-foreground mt-1">Making technology accessible for everyone.</p>
          </div>
          <div className="flex gap-8 text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors text-lg">
              About
            </a>
            <a href="#" className="hover:text-foreground transition-colors text-lg">
              Contact
            </a>
            <a href="#" className="hover:text-foreground transition-colors text-lg">
              Help
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-muted-foreground">
          <p>© 2026 Senior AI Class. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
