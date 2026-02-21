import { Link } from "@tanstack/react-router";
import { Linkedin, Github, Mail } from "lucide-react";

const navigation = [
  { name: "Research", href: "/proyectos" },
  { name: "Tools", href: "/herramientas" },
  { name: "Insights", href: "/blog" },
  { name: "Contact", href: "/contactar" },
];

export function Footer() {
  return (
    <footer className="bg-brand-navy text-brand-off-white border-t border-gray-700">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Main footer content */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
          {/* Left: Name */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-lg font-serif font-bold text-brand-white hover:text-brand-green-light transition-colors">
              David Pulido
            </Link>
          </div>

          {/* Center: Navigation links */}
          <div className="flex items-center gap-2 text-sm">
            {navigation.map((item, index) => (
              <span key={item.name} className="flex items-center gap-2">
                <Link
                  to={item.href}
                  className="text-brand-off-white hover:text-brand-green-light transition-colors font-medium"
                >
                  {item.name}
                </Link>
                {index < navigation.length - 1 && (
                  <span className="text-gray-500">·</span>
                )}
              </span>
            ))}
          </div>

          {/* Right: Social icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/david-pulido-romojaro/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-off-white hover:text-brand-green-light transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="https://github.com/davidpulido"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-off-white hover:text-brand-green-light transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="mailto:david.pulido@estudiante.uam.es"
              className="text-brand-off-white hover:text-brand-green-light transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Bottom: Copyright */}
        <div className="pt-6 border-t border-gray-700">
          <p className="text-center text-sm text-gray-400">
            © 2025 David Pulido · Equity Research & Financial Analysis
          </p>
        </div>
      </div>
    </footer>
  );
}
