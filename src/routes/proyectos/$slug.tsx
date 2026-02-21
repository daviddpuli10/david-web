import { createFileRoute, Link } from "@tanstack/react-router";
import { useTRPC } from "~/trpc/react";
import { useQuery } from "@tanstack/react-query";
import { PageLayout } from "~/components/PageLayout";
import { ArrowLeft, TrendingUp, BarChart3, PieChart, Activity, FileSpreadsheet, Presentation, FileText, ImageIcon, File, Download } from "lucide-react";

export const Route = createFileRoute("/proyectos/$slug")({
  component: ProjectDetailPage,
});

const getFileIcon = (fileName: string) => {
  const extension = fileName.split('.').pop()?.toLowerCase();
  
  switch (extension) {
    case 'xlsx':
    case 'xls':
    case 'csv':
      return <FileSpreadsheet className="h-5 w-5 text-green-600" />;
    case 'pptx':
    case 'ppt':
      return <Presentation className="h-5 w-5 text-orange-600" />;
    case 'pdf':
      return <FileText className="h-5 w-5 text-red-600" />;
    case 'jpg':
    case 'jpeg':
    case 'png':
    case 'gif':
    case 'webp':
      return <ImageIcon className="h-5 w-5 text-blue-600" />;
    default:
      return <File className="h-5 w-5 text-gray-600" />;
  }
};

const getFileName = (filePath: string) => {
  return filePath.split('/').pop() || filePath;
};

const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case "TrendingUp":
      return TrendingUp;
    case "BarChart3":
      return BarChart3;
    case "PieChart":
      return PieChart;
    case "Activity":
      return Activity;
    default:
      return TrendingUp;
  }
};

function ProjectDetailPage() {
  const { slug } = Route.useParams();
  const trpc = useTRPC();

  const projectQuery = useQuery(trpc.getProjectBySlug.queryOptions({ slug }));
  const minioBaseUrlQuery = useQuery(trpc.getMinioBaseUrl.queryOptions());
  
  const project = projectQuery.data;
  const baseUrl = minioBaseUrlQuery.data?.baseUrl || "";

  if (projectQuery.isLoading) {
    return (
      <PageLayout>
        <div className="py-12 text-center">
          <p className="text-gray-600">Cargando proyecto...</p>
        </div>
      </PageLayout>
    );
  }

  if (!project) {
    return (
      <PageLayout>
        <div className="py-12 text-center">
          <p className="text-red-600 mb-4">Proyecto no encontrado</p>
          <Link to="/proyectos" className="text-brand-blue-neon hover:underline">
            Volver a proyectos
          </Link>
        </div>
      </PageLayout>
    );
  }

  const IconComponent = getIconComponent(project.icon);
  const imageUrl = project.image ? `${baseUrl}/${project.image}` : "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop";
  const results = Array.isArray(project.results) ? project.results as Array<{ metric: string; value: string; change: string }> : [];

  return (
    <PageLayout>
      <div className="bg-gradient-to-br from-brand-white-pure to-brand-white-off">
        {/* Back Button */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
          <Link
            to="/proyectos"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-brand-blue-neon mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver a proyectos
          </Link>
        </div>

        {/* Hero Image Section */}
        <div className="relative h-96 mb-12">
          <img
            src={imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-brand-blue-neon text-brand-white-pure px-4 py-2 rounded-lg font-bold text-sm">
                  {project.category}
                </span>
                <div className="bg-brand-white-pure/95 p-2 rounded-lg">
                  <IconComponent className="h-6 w-6 text-brand-blue-dark" />
                </div>
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-brand-white-pure mb-2">
                {project.title}
              </h1>
              <p className="text-xl text-brand-white-off font-semibold">
                {project.client}
              </p>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
          {/* Description */}
          <div className="mb-12">
            <p className="text-xl text-gray-700 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Challenge */}
          <div className="mb-12 bg-brand-white-off p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-brand-black mb-4">Desafío</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {project.challenge}
            </p>
          </div>

          {/* Solution */}
          <div className="mb-12 bg-brand-white-off p-8 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-brand-black mb-4">Solución Implementada</h2>
            <ul className="space-y-3">
              {project.solution.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-brand-blue-neon text-2xl font-bold mt-1">•</span>
                  <span className="text-lg text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Results */}
          {results.length > 0 && (
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-brand-black mb-6">Resultados</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {results.map((result, i) => (
                  <div key={i} className="bg-brand-white-off p-6 rounded-xl shadow-lg">
                    <p className="text-4xl font-bold text-brand-blue-neon mb-2">
                      {result.value}
                    </p>
                    <p className="text-sm text-gray-600 font-semibold mb-2">
                      {result.metric}
                    </p>
                    <p className="text-sm text-green-600 font-semibold">{result.change}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technologies */}
          {project.technologies.length > 0 && (
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-brand-black mb-6">Tecnologías</h2>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-brand-white-off px-6 py-3 rounded-full text-base font-semibold text-gray-700 shadow-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Documents */}
          {project.documents && project.documents.length > 0 && (
            <div>
              <h2 className="text-3xl font-bold text-brand-black mb-6">Documentos Adjuntos</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.documents.map((docPath, i) => {
                  const fileName = getFileName(docPath);
                  const fileUrl = `${baseUrl}/${docPath}`;
                  
                  return (
                    <a
                      key={i}
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 bg-brand-white-off rounded-xl shadow-lg hover:shadow-xl transition-all group"
                    >
                      <div className="flex-shrink-0">
                        {getFileIcon(fileName)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-base font-medium text-gray-700 group-hover:text-brand-blue-neon truncate">
                          {fileName}
                        </p>
                      </div>
                      <Download className="h-5 w-5 text-gray-400 group-hover:text-brand-blue-neon flex-shrink-0" />
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
