import { useUIStore } from "~/stores/uiStore";
import { Eye, EyeOff, RotateCcw } from "lucide-react";

export function SectionVisibilitySettings() {
  const { sectionVisibility, toggleSection, resetSections } = useUIStore();

  const sections = [
    {
      key: "hero" as const,
      label: "Hero Section",
      description: "Bloque inicial de bienvenida y llamada a la acción principal.",
    },
    {
      key: "featuredWork" as const,
      label: "Featured Work Section",
      description: "Sección destacada con los 3 mejores trabajos: investigación, herramientas y análisis.",
    },
    {
      key: "equityResearch" as const,
      label: "Equity Research Section",
      description: "Sección principal de investigación de equity con reportes publicados y cobertura sectorial.",
    },
    {
      key: "financialTools" as const,
      label: "Financial Tools Section",
      description: "Sección de herramientas cuantitativas con modelos interactivos como DCF, calculadoras de retorno, y análisis de factores.",
    },
    {
      key: "insights" as const,
      label: "Market Insights Section",
      description: "Sección de Research & Commentary: análisis original, ideas de inversión, y notas sobre libros que forman la perspectiva de mercado.",
    },
    // Removed keys: expertise, stats, projects, cta, as they were replaced by a single static 'Previews' section on the landing page.
  ];

  return (
    <div className="mt-8">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-2xl font-semibold text-brand-black">
          Section Visibility Settings
        </h3>
        <button
          onClick={resetSections}
          className="flex items-center gap-1 text-sm text-gray-600 hover:text-brand-blue-neon transition-colors"
          aria-label="Reset all section visibility settings"
        >
          <RotateCcw className="h-4 w-4" />
          Reset All
        </button>
      </div>
      <p className="text-gray-600 mb-6 border-b pb-4">
        Controla qué secciones principales se muestran en la landing page.
      </p>

      <div className="space-y-4">
        {sections.map((section) => {
          const isVisible = sectionVisibility[section.key];
          return (
            <div
              key={section.key}
              className="flex items-center justify-between p-4 bg-brand-white-off rounded-lg shadow-sm"
            >
              <div>
                <p className="font-semibold text-brand-black">
                  {section.label}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {section.description}
                </p>
              </div>
              <button
                onClick={() => toggleSection(section.key)}
                className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  isVisible
                    ? "bg-brand-blue-neon text-brand-white-pure hover:bg-brand-blue-dark"
                    : "bg-gray-300 text-gray-700 hover:bg-gray-400"
                }`}
              >
                {isVisible ? (
                  <>
                    <Eye className="h-4 w-4" />
                    Visible
                  </>
                ) : (
                  <>
                    <EyeOff className="h-4 w-4" />
                    Oculto
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-4 text-sm bg-blue-50 border-l-4 border-brand-blue-neon text-gray-700 rounded-lg">
        <p className="font-semibold">Nota:</p>
        <p>
          Los cambios se guardan automáticamente. Las secciones de Contenido (Portfolio, Proyectos, Herramientas, Blog y Contactar) ahora tienen sus propias rutas de página y ya no son secciones desplazables en la landing.
        </p>
      </div>
    </div>
  );
}
