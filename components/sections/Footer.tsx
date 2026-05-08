import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-10 md:py-12">
      <div className="container">
        <div className="grid gap-8 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              Modern websites for Singapore small businesses. Fixed price,
              7-day delivery.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-8 md:col-span-7">
            <nav>
              <h3 className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">
                Studio
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a href="#services" className="transition-colors hover:text-foreground">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="transition-colors hover:text-foreground">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#process" className="transition-colors hover:text-foreground">
                    Process
                  </a>
                </li>
              </ul>
            </nav>

            <nav>
              <h3 className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">
                Contact
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a href="mailto:hello@siteforge.sg" className="transition-colors hover:text-foreground">
                    Email
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/6500000000" className="transition-colors hover:text-foreground">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href="https://cal.com/siteforge/intro" className="transition-colors hover:text-foreground">
                    Cal.com
                  </a>
                </li>
              </ul>
            </nav>

            <nav>
              <h3 className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground sm:text-xs">
                Legal
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                <li>
                  <a href="#" className="transition-colors hover:text-foreground">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="transition-colors hover:text-foreground">
                    Terms
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-5 text-xs text-muted-foreground md:mt-12 md:flex-row md:items-center md:gap-4">
          <p>&copy; 2026 SiteForge · All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.2em]">
            Made in Singapore
          </p>
        </div>
      </div>
    </footer>
  );
}
