import { Award, Download } from "lucide-react";
import { useTRPC } from "~/trpc/react";
import { useQuery } from "@tanstack/react-query";
import { ProfessionalTimeline } from "~/components/ProfessionalTimeline";

export function CVContent() {
  const trpc = useTRPC();
  
  const certificationsQuery = useQuery(trpc.listCVCertifications.queryOptions());
  const skillsQuery = useQuery(trpc.listCVSkills.queryOptions());
  const languagesQuery = useQuery(trpc.listCVLanguages.queryOptions());

  const certifications = certificationsQuery.data || [];
  const skills = skillsQuery.data || [];
  const languages = languagesQuery.data || [];

  const isLoading = 
    certificationsQuery.isLoading ||
    skillsQuery.isLoading ||
    languagesQuery.isLoading;

  if (isLoading) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-600">Cargando CV...</p>
      </div>
    );
  }

  return (
    <div id="cv">
      {/* Header */}
      <section className="bg-gradient-to-br from-brand-blue-dark to-brand-blue-neon text-brand-white-pure py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-5xl font-bold mb-4">David Pulido Romojaro</h1>
              <div className="text-brand-white-off space-y-1">
                <p className="text-xl font-semibold mb-2">Audit Intern - Financial Services | Equity Analyst | CFA Level 1 Candidate</p>
                <p>📍 Madrid, España</p>
                <p>📧 david.pulido@uam.es</p>
                <p>🎓 Universidad Autónoma de Madrid - ADE (3er año)</p>
              </div>
            </div>
            <a 
              href="/david-pulido-cv.pdf" 
              download="David-Pulido-CV.pdf"
              className="flex items-center gap-2 bg-brand-white-pure text-brand-blue-neon px-6 py-3 rounded-lg font-semibold hover:bg-brand-white-off transition-colors"
            >
              <Download className="h-5 w-5" />
              Descargar PDF
            </a>
          </div>
        </div>
      </section>

      {/* Professional Timeline - Main Section */}
      <ProfessionalTimeline />

      {/* Additional Information */}
      <section className="py-16 section-background">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <Award className="h-7 w-7 text-brand-blue-dark" />
              <h2 className="text-2xl font-bold text-brand-black uppercase">Información Adicional</h2>
            </div>
            <div className="border-b-2 border-gray-300"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Certifications */}
            <div className="bg-brand-white-pure p-6 rounded-lg">
              <h3 className="text-xl font-bold text-brand-black mb-4">Certificaciones</h3>
              <ul className="space-y-2">
                {certifications.map((cert) => (
                  <li key={cert.id} className="flex items-start gap-3">
                    <span className="text-brand-blue-neon mt-1">•</span>
                    <span className="text-gray-700">{cert.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* IT Skills */}
            <div className="bg-brand-white-pure p-6 rounded-lg">
              <h3 className="text-xl font-bold text-brand-black mb-4">Habilidades Informáticas</h3>
              <ul className="space-y-2">
                {skills.map((skill) => (
                  <li key={skill.id} className="flex items-start gap-3">
                    <span className="text-brand-blue-neon mt-1">•</span>
                    <span className="text-gray-700">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Languages */}
            <div className="bg-brand-white-pure p-6 rounded-lg md:col-span-2">
              <h3 className="text-xl font-bold text-brand-black mb-4">Idiomas</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {languages.map((lang) => (
                  <div key={lang.id} className="flex items-center gap-3">
                    <span className="text-brand-blue-neon">•</span>
                    <span className="text-gray-700">
                      <span className="font-semibold">{lang.language}:</span> {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
