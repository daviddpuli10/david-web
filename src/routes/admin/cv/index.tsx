import { createFileRoute } from "@tanstack/react-router";
import { useTRPC } from "~/trpc/react";
import { useQuery } from "@tanstack/react-query";
import { GraduationCap, Briefcase, TrendingUp, Award, Code, Globe } from "lucide-react";

export const Route = createFileRoute("/admin/cv/")({
  component: AdminCVPage,
});

function AdminCVPage() {
  const trpc = useTRPC();

  const educationQuery = useQuery(trpc.listCVEducation.queryOptions());
  const experienceQuery = useQuery(trpc.listCVExperience.queryOptions());
  const activitiesQuery = useQuery(trpc.listCVActivities.queryOptions());
  const certificationsQuery = useQuery(trpc.listCVCertifications.queryOptions());
  const skillsQuery = useQuery(trpc.listCVSkills.queryOptions());
  const languagesQuery = useQuery(trpc.listCVLanguages.queryOptions());

  const education = educationQuery.data || [];
  const experience = experienceQuery.data || [];
  const activities = activitiesQuery.data || [];
  const certifications = certificationsQuery.data || [];
  const skills = skillsQuery.data || [];
  const languages = languagesQuery.data || [];

  const sections = [
    {
      title: "Educación",
      icon: GraduationCap,
      count: education.length,
      items: education.map((e) => ({ id: e.id, title: e.institution, subtitle: e.degree })),
      addUrl: "/admin/cv/education/new",
      editUrlBase: "/admin/cv/education",
    },
    {
      title: "Experiencia",
      icon: Briefcase,
      count: experience.length,
      items: experience.map((e) => ({ id: e.id, title: e.position, subtitle: e.company })),
      addUrl: "/admin/cv/experience/new",
      editUrlBase: "/admin/cv/experience",
    },
    {
      title: "Otras Actividades",
      icon: TrendingUp,
      count: activities.length,
      items: activities.map((a) => ({ id: a.id, title: a.title, subtitle: a.period })),
      addUrl: "/admin/cv/activities/new",
      editUrlBase: "/admin/cv/activities",
    },
    {
      title: "Certificaciones",
      icon: Award,
      count: certifications.length,
      items: certifications.map((c) => ({ id: c.id, title: c.name, subtitle: "" })),
      addUrl: "/admin/cv/certifications/new",
      editUrlBase: "/admin/cv/certifications",
    },
    {
      title: "Habilidades",
      icon: Code,
      count: skills.length,
      items: skills.map((s) => ({ id: s.id, title: s.name, subtitle: "" })),
      addUrl: "/admin/cv/skills/new",
      editUrlBase: "/admin/cv/skills",
    },
    {
      title: "Idiomas",
      icon: Globe,
      count: languages.length,
      items: languages.map((l) => ({ id: l.id, title: l.language, subtitle: l.level })),
      addUrl: "/admin/cv/languages/new",
      editUrlBase: "/admin/cv/languages",
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-brand-black mb-2">CV Management</h1>
        <p className="text-gray-600">Manage your curriculum vitae sections</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <div key={section.title} className="bg-brand-white-pure rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-brand-blue-neon/10 p-3 rounded-lg">
                  <Icon className="h-6 w-6 text-brand-blue-neon" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-brand-black">{section.title}</h2>
                  <p className="text-sm text-gray-600">{section.count} entries</p>
                </div>
              </div>

              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto">
                {section.items.length === 0 ? (
                  <p className="text-gray-500 text-sm italic">No entries yet</p>
                ) : (
                  section.items.map((item) => (
                    <div key={item.id} className="p-3 bg-brand-white-off rounded-lg">
                      <p className="font-semibold text-sm text-brand-black">{item.title}</p>
                      {item.subtitle && (
                        <p className="text-xs text-gray-600">{item.subtitle}</p>
                      )}
                    </div>
                  ))
                )}
              </div>

              <button
                onClick={() => {
                  window.location.href = section.addUrl;
                }}
                className="w-full bg-brand-blue-neon text-brand-white-pure px-4 py-2 rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors text-sm"
              >
                Add New
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-yellow-700">
              <strong>Note:</strong> Individual edit/delete functionality for CV entries will be available soon. For now, you can add new entries to each section.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
