import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTRPC } from "~/trpc/react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { ImageUpload } from "~/components/ImageUpload";
import { FileUpload } from "~/components/FileUpload";
import { Save, ArrowLeft, Plus, X } from "lucide-react";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/admin/proyectos/$projectId")({
  component: EditProjectPage,
});

const projectSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  category: z.string().min(1, "Category is required"),
  client: z.string().min(1, "Client is required"),
  description: z.string().min(1, "Description is required"),
  challenge: z.string().min(1, "Challenge is required"),
  icon: z.string(),
  published: z.boolean(),
  order: z.number().optional(),
});

type ProjectFormData = z.infer<typeof projectSchema>;

function EditProjectPage() {
  const { projectId } = Route.useParams();
  const navigate = useNavigate();
  const trpc = useTRPC();
  const [image, setImage] = useState<string | null>(null);
  const [solution, setSolution] = useState<string[]>([""]);
  const [results, setResults] = useState<Array<{ metric: string; value: string; change: string }>>([
    { metric: "", value: "", change: "" },
  ]);
  const [technologies, setTechnologies] = useState<string[]>([""]);
  const [documents, setDocuments] = useState<string[]>([]);

  const projectQuery = useQuery(trpc.getProject.queryOptions({ id: parseInt(projectId) }));
  const project = projectQuery.data;

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
  });

  useEffect(() => {
    if (project) {
      reset({
        title: project.title,
        slug: project.slug,
        category: project.category,
        client: project.client,
        description: project.description,
        challenge: project.challenge,
        icon: project.icon,
        published: project.published,
        order: project.order,
      });
      setImage(project.image || null);
      setSolution(project.solution.length > 0 ? project.solution : [""]);
      setResults(
        project.results && Array.isArray(project.results) && project.results.length > 0
          ? (project.results as Array<{ metric: string; value: string; change: string }>)
          : [{ metric: "", value: "", change: "" }]
      );
      setTechnologies(project.technologies.length > 0 ? project.technologies : [""]);
      setDocuments(project.documents || []);
    }
  }, [project, reset]);

  const updateMutation = useMutation(
    trpc.updateProject.mutationOptions({
      onSuccess: () => {
        toast.success("Project updated successfully!");
        void navigate({ to: "/admin/proyectos" });
      },
      onError: (error) => {
        toast.error(`Failed to update: ${error.message}`);
      },
    })
  );

  const onSubmit = (data: ProjectFormData) => {
    const filteredSolution = solution.filter((s) => s.trim() !== "");
    const filteredTechnologies = technologies.filter((t) => t.trim() !== "");
    const filteredResults = results.filter((r) => r.metric.trim() !== "" || r.value.trim() !== "");

    if (filteredSolution.length === 0) {
      toast.error("Please add at least one solution item");
      return;
    }

    updateMutation.mutate({
      id: parseInt(projectId),
      ...data,
      solution: filteredSolution,
      results: filteredResults,
      technologies: filteredTechnologies,
      image: image || undefined,
      documents: documents.length > 0 ? documents : undefined,
      order: data.order,
    });
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    setValue("slug", slug);
  };

  if (projectQuery.isLoading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Project not found</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <button
          onClick={() => navigate({ to: "/admin/proyectos" })}
          className="flex items-center gap-2 text-gray-600 hover:text-brand-blue-neon mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </button>
        <h1 className="text-3xl font-bold text-brand-black mb-2">Edit Project</h1>
        <p className="text-gray-600">Update your portfolio project</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-brand-black mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="title" className="block text-sm font-semibold text-brand-black mb-2">
                Title *
              </label>
              <input
                id="title"
                type="text"
                {...register("title")}
                onChange={(e) => {
                  register("title").onChange(e);
                  handleTitleChange(e);
                }}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.title && (
                <p className="mt-2 text-sm text-red-600">{errors.title.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label htmlFor="slug" className="block text-sm font-semibold text-brand-black mb-2">
                Slug *
              </label>
              <input
                id="slug"
                type="text"
                {...register("slug")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.slug && (
                <p className="mt-2 text-sm text-red-600">{errors.slug.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-semibold text-brand-black mb-2">
                Category *
              </label>
              <select
                id="category"
                {...register("category")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              >
                <option value="">Select category</option>
                <option value="Gestión de Carteras">Gestión de Carteras</option>
                <option value="Trading Cuantitativo">Trading Cuantitativo</option>
                <option value="Ingeniería Financiera">Ingeniería Financiera</option>
                <option value="Risk Management">Risk Management</option>
                <option value="Trading de Derivados">Trading de Derivados</option>
                <option value="Análisis Cuantitativo">Análisis Cuantitativo</option>
              </select>
              {errors.category && (
                <p className="mt-2 text-sm text-red-600">{errors.category.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="client" className="block text-sm font-semibold text-brand-black mb-2">
                Client *
              </label>
              <input
                id="client"
                type="text"
                {...register("client")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              />
              {errors.client && (
                <p className="mt-2 text-sm text-red-600">{errors.client.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="icon" className="block text-sm font-semibold text-brand-black mb-2">
                Icon
              </label>
              <select
                id="icon"
                {...register("icon")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
              >
                <option value="TrendingUp">TrendingUp</option>
                <option value="BarChart3">BarChart3</option>
                <option value="PieChart">PieChart</option>
                <option value="Activity">Activity</option>
              </select>
            </div>

            <div>
              <label htmlFor="order" className="block text-sm font-semibold text-brand-black mb-2">
                Order
              </label>
              <input
                id="order"
                type="number"
                {...register("order", { valueAsNumber: true })}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
                placeholder="999"
              />
              <p className="mt-1 text-xs text-gray-500">
                Lower numbers appear first (default: 999)
              </p>
              {errors.order && (
                <p className="mt-2 text-sm text-red-600">{errors.order.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label htmlFor="description" className="block text-sm font-semibold text-brand-black mb-2">
                Description *
              </label>
              <textarea
                id="description"
                rows={3}
                {...register("description")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors resize-none"
              />
              {errors.description && (
                <p className="mt-2 text-sm text-red-600">{errors.description.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label htmlFor="challenge" className="block text-sm font-semibold text-brand-black mb-2">
                Challenge *
              </label>
              <textarea
                id="challenge"
                rows={3}
                {...register("challenge")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors resize-none"
              />
              {errors.challenge && (
                <p className="mt-2 text-sm text-red-600">{errors.challenge.message}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <ImageUpload
                bucket="project-images"
                currentImage={image}
                onImageChange={setImage}
                label="Project Image"
              />
            </div>

            <div className="md:col-span-2">
              <FileUpload
                bucket="project-documents"
                currentFiles={documents}
                onFilesChange={setDocuments}
                label="Additional Documents (Excel, PowerPoint, PDFs, Images)"
              />
            </div>
          </div>
        </div>

        {/* Solution Items */}
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-brand-black">Solution Items *</h2>
            <button
              type="button"
              onClick={() => setSolution([...solution, ""])}
              className="flex items-center gap-2 px-4 py-2 bg-brand-blue-neon text-brand-white-pure rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors text-sm"
            >
              <Plus className="h-4 w-4" />
              Add Item
            </button>
          </div>
          <div className="space-y-3">
            {solution.map((item, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => {
                    const newSolution = [...solution];
                    newSolution[index] = e.target.value;
                    setSolution(newSolution);
                  }}
                  className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
                  placeholder={`Solution item ${index + 1}`}
                />
                {solution.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setSolution(solution.filter((_, i) => i !== index))}
                    className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-brand-black">Results</h2>
            <button
              type="button"
              onClick={() => setResults([...results, { metric: "", value: "", change: "" }])}
              className="flex items-center gap-2 px-4 py-2 bg-brand-blue-neon text-brand-white-pure rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors text-sm"
            >
              <Plus className="h-4 w-4" />
              Add Result
            </button>
          </div>
          <div className="space-y-4">
            {results.map((result, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 border-2 border-gray-200 rounded-lg">
                <input
                  type="text"
                  value={result.metric}
                  onChange={(e) => {
                    const newResults = [...results];
                    newResults[index]!.metric = e.target.value;
                    setResults(newResults);
                  }}
                  className="px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
                  placeholder="Metric name"
                />
                <input
                  type="text"
                  value={result.value}
                  onChange={(e) => {
                    const newResults = [...results];
                    newResults[index]!.value = e.target.value;
                    setResults(newResults);
                  }}
                  className="px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
                  placeholder="Value"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={result.change}
                    onChange={(e) => {
                      const newResults = [...results];
                      newResults[index]!.change = e.target.value;
                      setResults(newResults);
                    }}
                    className="flex-1 px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
                    placeholder="Change"
                  />
                  {results.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setResults(results.filter((_, i) => i !== index))}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technologies */}
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-brand-black">Technologies</h2>
            <button
              type="button"
              onClick={() => setTechnologies([...technologies, ""])}
              className="flex items-center gap-2 px-4 py-2 bg-brand-blue-neon text-brand-white-pure rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors text-sm"
            >
              <Plus className="h-4 w-4" />
              Add Technology
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {technologies.map((tech, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={tech}
                  onChange={(e) => {
                    const newTech = [...technologies];
                    newTech[index] = e.target.value;
                    setTechnologies(newTech);
                  }}
                  className="flex-1 px-4 py-2 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
                  placeholder="Technology name"
                />
                {technologies.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setTechnologies(technologies.filter((_, i) => i !== index))}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Publish */}
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3">
            <input
              id="published"
              type="checkbox"
              {...register("published")}
              className="w-5 h-5 rounded border-gray-300 text-brand-blue-neon focus:ring-brand-blue-neon"
            />
            <label htmlFor="published" className="text-sm font-semibold text-brand-black">
              Published
            </label>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="flex items-center gap-2 bg-brand-blue-neon text-brand-white-pure px-6 py-3 rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors disabled:bg-gray-400"
          >
            {updateMutation.isPending ? (
              <>Saving...</>
            ) : (
              <>
                <Save className="h-5 w-5" />
                Update Project
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => navigate({ to: "/admin/proyectos" })}
            className="px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
