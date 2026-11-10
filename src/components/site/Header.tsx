import { Link } from "@tanstack/react-router";
import { Mail, Menu, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { mainNav, site, whatsappLink } from "@/data/site";
import { cn } from "@/lib/utils";
import { Logo, SocialIcon, WhatsAppIcon } from "./Brand";

function TopBar() {
  return (
    <div className="bg-primary-deep text-on-dark-muted">
      <div className="container-site flex h-9 items-center justify-between gap-4 text-xs">
        <div className="flex min-w-0 items-center gap-5">
          <a href={site.phoneHref} className="flex items-center gap-1.5 hover:text-on-dark">
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{site.phoneDisplay}</span>
          </a>
          <a href={`mailto:${site.email}`} className="hidden items-center gap-1.5 hover:text-on-dark sm:flex">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {site.email}
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 hover:text-on-dark md:flex"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            WhatsApp us
          </a>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {(["instagram", "facebook", "youtube"] as const).map((n) => (
            <a
              key={n}
              href={site.social[n]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Hector Voyages on ${n}`}
              className="hover:text-accent"
            >
              <SocialIcon name={n} className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "overflow-hidden transition-[max-height] duration-500",
          scrolled ? "max-h-0" : "max-h-9",
        )}
      >
        <TopBar />
      </div>
      <div
        className={cn(
          "transition-all duration-500",
          scrolled
            ? "bg-card/95 shadow-soft backdrop-blur-md"
            : "bg-gradient-to-b from-primary-deep/40 to-transparent",
        )}
      >
        <div
          className={cn(
            "container-site grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 transition-all duration-500",
            scrolled ? "h-16" : "h-20",
          )}
        >
          <Logo tone={scrolled ? "color" : "light"} className={scrolled ? "h-10" : "h-12"} />

          <nav aria-label="Main" className="hidden justify-center lg:flex">
            <ul className="flex items-center gap-1 xl:gap-2">
              {mainNav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={cn(
                      "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                      scrolled ? "text-foreground hover:text-primary" : "text-on-dark/90 hover:text-on-dark",
                    )}
                    activeProps={{ className: "text-accent!" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-end gap-2">
            <Button asChild variant="cta" className="hidden sm:inline-flex">
              <Link to="/plan-your-journey">Plan Your Journey</Link>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn("lg:hidden", !scrolled && "text-on-dark hover:bg-on-dark/10")}
                  aria-label="Open menu"
                >
                  <Menu className="size-6!" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[86vw] max-w-sm bg-paper p-0">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="flex h-full flex-col p-6">
                  <div className="h-11">
                    <Logo className="h-11" />
                  </div>
                  <nav aria-label="Mobile" className="mt-8">
                    <ul className="space-y-1">
                      {mainNav.map((item) => (
                        <li key={item.to}>
                          <SheetClose asChild>
                            <Link
                              to={item.to}
                              className="block rounded-xl px-3 py-3 font-serif text-2xl text-primary hover:bg-secondary"
                              activeProps={{ className: "text-accent-deep" }}
                            >
                              {item.label}
                            </Link>
                          </SheetClose>
                        </li>
                      ))}
                      <li>
                        <SheetClose asChild>
                          <Link
                            to="/travel-information"
                            className="block rounded-xl px-3 py-3 font-serif text-2xl text-primary hover:bg-secondary"
                          >
                            Travel Information
                          </Link>
                        </SheetClose>
                      </li>
                    </ul>
                  </nav>
                  <div className="mt-auto space-y-3 pt-8">
                    <SheetClose asChild>
                      <Button asChild variant="cta" size="lg" className="w-full">
                        <Link to="/plan-your-journey">Plan Your Journey</Link>
                      </Button>
                    </SheetClose>
                    <Button asChild variant="whatsapp" size="lg" className="w-full">
                      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                        <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
