import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Download, Home } from "lucide-react";
import { useState } from "react";

const navigation = [
  { name: "Investment Ideas", href: "/proyectos" },
  { name: "Tools", href: "/herramientas" },
  { name: "Insights", href: "/blog" },
  { name: "About & Contact", href: "/contactar" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <header className="sticky top-0 z-50 bg-brand-white shadow-sm">
      {/* Opportunity Banner */}
      <div className="bg-brand-navy text-brand-white py-2 px-4">
        <div className="mx-auto max-w-7xl">
          <p className="text-center text-sm font-medium">
            <span className="inline-flex items-center gap-2">
              <span className="inline-block w-2 h-2 bg-brand-green rounded-full animate-pulse"></span>
              Open to Opportunities — L/S Equity & Asset Management
            </span>
          </p>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center text-brand-navy hover:text-brand-green transition-colors duration-200">
              <Home className="h-7 w-7" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            {navigation.map((item) => {
              const isActive = currentPath === item.href || 
                (item.href !== "/" && currentPath.startsWith(item.href));
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={isActive ? "nav-link-active" : "nav-link"}
                >
                  {item.name}
                </Link>
              );
            })}
            
            {/* Download CV CTA */}
            <a
              href="/CV - David Pulido.pdf"
              download="David-Pulido-CV.pdf"
              className="inline-flex items-center gap-2 button-primary ml-4"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-brand-navy hover:text-brand-green"
            >
              <span className="sr-only">Open menu</span>
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="space-y-1">
              {navigation.map((item) => {
                const isActive = currentPath === item.href ||
                  (item.href !== "/" && currentPath.startsWith(item.href));
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3 py-2 text-base font-semibold transition-colors duration-200 ${
                      isActive
                        ? "text-brand-green"
                        : "text-brand-charcoal hover:text-brand-green"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <div className="px-3 py-2">
                <a
                  href="/CV - David Pulido.pdf"
                  download="David-Pulido-CV.pdf"
                  className="inline-flex items-center gap-2 button-primary w-full justify-center"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
