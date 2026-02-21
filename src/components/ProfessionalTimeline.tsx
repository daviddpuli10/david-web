import { Trophy } from "lucide-react";

interface TimelineEvent {
  date: string;
  title: string;
  company: string;
  category: string;
  description: string;
  metrics: string[];
  color: "Purple" | "Blue" | "Green" | "Red" | "DarkGreen" | "Orange";
  isCurrent?: boolean;
  logoPath?: string;
}

const timelineData: TimelineEvent[] = [
  {
    date: "Oct 2022 - Jul 2023",
    title: "Digital Marketing Analyst",
    company: "Unigow SL",
    category: "Startup / Tech",
    description: "Inicio en el ecosistema startup EdTech. Foco en análisis de funnels de adquisición y estrategia de contenido SEO.",
    metrics: ["+15% Revenue Growth", "Investor Pitch Deck Prep"],
    color: "Purple",
    logoPath: "/unigow.jpg",
  },
  {
    date: "Oct 2023 - Presente",
    title: "Grado en ADE (Business Management)",
    company: "Universidad Autónoma de Madrid",
    category: "Education",
    description: "Inicio de formación académica superior. Actualmente en 3er año. Miembro activo de UAM Finance Society.",
    metrics: ["GPA Esperado: 8.3", "Programa COOPERA"],
    color: "Blue",
    logoPath: "/logo-uam.png",
  },
  {
    date: "Nov 2023 - Oct 2024",
    title: "3rd Place - Investment League",
    company: "Liga de Bolsa Universitaria",
    category: "Finance Competition",
    description: "Gestión de cartera multi-activo en competición contra más de 70 equipos universitarios.",
    metrics: ["31% Total Return", "30+ Decisiones de Inversión", "AI for Equity Research"],
    color: "Green",
  },
  {
    date: "Oct 2024 - Presente",
    title: "Árbitro de Fútbol (Referee)",
    company: "RFEF (Real Federación Española de Fútbol)",
    category: "Leadership / Soft Skills",
    description: "Gestión de conflictos y toma de decisiones rápida bajo presión en más de 300 partidos.",
    metrics: ["Liderazgo", "Pensamiento Crítico", "Gestión de Presión"],
    color: "Red",
    logoPath: "/rfef.png",
  },
  {
    date: "Sept 2025 - Presente",
    title: "Equity Analyst (Student Fund)",
    company: "Arcanix Fund",
    category: "Investment Banking",
    description: "Análisis fundamental (DCF, DDM, Multiples) y valoración de empresas cotizadas.",
    metrics: ["Reportes Sector Bancario", "2M€ AuM (Belgian Fund)"],
    color: "DarkGreen",
    logoPath: "/arcanixfund_logo.jpg",
  },
  {
    date: "Jan 2026 - Presente",
    title: "Audit Intern - Financial Services",
    company: "PricewaterhouseCoopers (PwC)",
    category: "Big 4 / Corporate",
    description: "Análisis de estados financieros de instituciones financieras y evaluación de riesgos regulatorios.",
    metrics: ["Análisis de Riesgo de Crédito", "Ratios de Capital", "Perfiles de Liquidez"],
    color: "Orange",
    isCurrent: true,
    logoPath: "/pwc.png",
  },
];

const getColorClasses = (color: TimelineEvent["color"]) => {
  const colorMap = {
    Purple: {
      badge: "bg-purple-50 text-purple-700 border-purple-200",
      icon: "from-purple-500 to-purple-600",
      iconRing: "ring-purple-100",
      cardBorder: "border-purple-200",
      cardHover: "hover:border-purple-300",
    },
    Blue: {
      badge: "bg-blue-50 text-blue-700 border-blue-200",
      icon: "from-blue-500 to-blue-600",
      iconRing: "ring-blue-100",
      cardBorder: "border-blue-200",
      cardHover: "hover:border-blue-300",
    },
    Green: {
      badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: "from-emerald-500 to-emerald-600",
      iconRing: "ring-emerald-100",
      cardBorder: "border-emerald-200",
      cardHover: "hover:border-emerald-300",
    },
    Red: {
      badge: "bg-red-50 text-red-700 border-red-200",
      icon: "from-red-500 to-red-600",
      iconRing: "ring-red-100",
      cardBorder: "border-red-200",
      cardHover: "hover:border-red-300",
    },
    DarkGreen: {
      badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
      icon: "from-emerald-600 to-emerald-700",
      iconRing: "ring-emerald-100",
      cardBorder: "border-emerald-200",
      cardHover: "hover:border-emerald-300",
    },
    Orange: {
      badge: "bg-orange-50 text-orange-700 border-orange-200",
      icon: "from-orange-500 to-orange-600",
      iconRing: "ring-orange-100",
      cardBorder: "border-orange-200",
      cardHover: "hover:border-orange-300",
    },
  };
  return colorMap[color];
};


export function ProfessionalTimeline() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold mb-4 text-brand-navy">
            Timeline Profesional
          </h2>
          <p className="text-brand-text-secondary text-lg max-w-3xl mx-auto leading-relaxed">
            Progresión desde marketing en startups hasta auditoría en Big 4 y análisis de inversiones
          </p>
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-brand-text-secondary">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-gray-300"></div>
            <span className="font-medium">High Achiever • Analítico • Orientado a Resultados</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-gray-300"></div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line with gradient */}
          <div className="absolute left-6 md:left-10 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gray-200 via-gray-300 to-gray-200"></div>

          {/* Timeline events */}
          <div className="space-y-12">
            {timelineData.map((event, index) => {
              const colors = getColorClasses(event.color);

              return (
                <div
                  key={index}
                  className="relative pl-16 md:pl-24 group"
                >
                  {/* Timeline dot and icon */}
                  <div className="absolute left-0 flex items-center">
                    <div
                      className={`
                        w-12 h-12 md:w-20 md:h-20
                        rounded-2xl
                        ${event.logoPath ? 'bg-white' : `bg-gradient-to-br ${colors.icon}`}
                        flex items-center justify-center
                        shadow-lg
                        ring-4 ring-white ${colors.iconRing}
                        transition-all duration-300
                        group-hover:scale-110 group-hover:shadow-xl
                        ${event.isCurrent ? 'animate-pulse-glow ring-8 ring-amber-100' : ''}
                        overflow-hidden
                      `}
                    >
                      {event.logoPath ? (
                        <img
                          src={event.logoPath}
                          alt={event.company}
                          className="w-full h-full object-contain p-1.5"
                        />
                      ) : (
                        <Trophy className="w-6 h-6 md:w-10 md:h-10 text-white" strokeWidth={2} />
                      )}
                    </div>
                  </div>

                  {/* Content card */}
                  <div
                    className={`
                      bg-white rounded-2xl 
                      shadow-sm hover:shadow-xl 
                      transition-all duration-300 
                      p-6 md:p-8 
                      border-2 ${colors.cardBorder} ${colors.cardHover}
                      ${event.isCurrent ? 'ring-2 ring-amber-200 shadow-amber-100' : ''}
                      group-hover:-translate-y-1
                    `}
                  >
                    {/* Header */}
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-5">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span
                            className={`
                              inline-flex items-center 
                              px-3 py-1.5 
                              rounded-lg 
                              text-xs font-semibold 
                              border ${colors.badge}
                              tracking-wide uppercase
                            `}
                          >
                            {event.category}
                          </span>
                          {event.isCurrent && (
                            <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 tracking-wide uppercase">
                              <span className="mr-1.5">⭐</span> Actual
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold mb-2 text-brand-navy">
                          {event.title}
                        </h3>
                        <p className="text-base md:text-lg font-semibold text-gray-800">
                          {event.company}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-sm font-medium text-gray-500 lg:whitespace-nowrap">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {event.date}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm md:text-base text-gray-700 mb-6 leading-relaxed">
                      {event.description}
                    </p>

                    {/* Metrics - Success Pills */}
                    {event.metrics.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-xs font-semibold text-brand-text-secondary uppercase tracking-wider">
                          <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Key Achievements
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {event.metrics.map((metric, metricIndex) => (
                            <span
                              key={metricIndex}
                              className="
                                inline-flex items-center 
                                px-4 py-2 
                                rounded-xl 
                                text-sm font-semibold 
                                bg-gradient-to-r from-emerald-50 to-green-50
                                text-brand-green
                                border border-brand-green/30
                                transition-all duration-200
                                hover:shadow-md hover:scale-105
                                cursor-default
                              "
                            >
                              <svg className="w-3.5 h-3.5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                              </svg>
                              {metric}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gray-50 rounded-full border border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></div>
              <span className="text-sm font-medium text-brand-charcoal">
                Enfocado en Finanzas e Inversión
              </span>
            </div>
            <div className="w-px h-4 bg-gray-300"></div>
            <span className="text-sm font-medium text-brand-charcoal">
              Perfil Analítico
            </span>
            <div className="w-px h-4 bg-gray-300"></div>
            <span className="text-sm font-medium text-brand-charcoal">
              Orientado a Resultados
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(251, 191, 36, 0.4);
          }
          50% {
            box-shadow: 0 0 0 8px rgba(251, 191, 36, 0);
          }
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
