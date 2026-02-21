import { createFileRoute, Link } from "@tanstack/react-router";
import { useTRPC } from "~/trpc/react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";

export const Route = createFileRoute("/admin/proyectos/")({
  component: AdminProjectsListPage,
});

function AdminProjectsListPage() {
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const projectsQuery = useQuery(trpc.listProjects.queryOptions());
  const projects = projectsQuery.data || [];

  const deleteMutation = useMutation(
    trpc.deleteProject.mutationOptions({
      onSuccess: () => {
        toast.success("Project deleted successfully");
        void queryClient.invalidateQueries({ queryKey: trpc.listProjects.queryKey() });
      },
      onError: (error) => {
        toast.error(`Failed to delete: ${error.message}`);
      },
    })
  );

  const handleDelete = (id: number, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteMutation.mutate({ id });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-brand-black mb-2">Projects</h1>
          <p className="text-gray-600">Manage your portfolio projects</p>
        </div>
        <Link
          to="/admin/proyectos/new"
          className="bg-brand-blue-neon text-brand-white-pure px-6 py-3 rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors flex items-center gap-2"
        >
          <Plus className="h-5 w-5" />
          New Project
        </Link>
      </div>

      {projectsQuery.isLoading ? (
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-8 text-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      ) : projects.length === 0 ? (
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-8 text-center">
          <p className="text-gray-600 mb-4">No projects yet</p>
          <Link
            to="/admin/proyectos/new"
            className="inline-flex items-center gap-2 bg-brand-blue-neon text-brand-white-pure px-6 py-3 rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors"
          >
            <Plus className="h-5 w-5" />
            Create Your First Project
          </Link>
        </div>
      ) : (
        <div className="bg-brand-white-pure rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Client
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {projects.map((project) => (
                  <tr key={project.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-brand-black">{project.title}</div>
                      <div className="text-xs text-gray-500">{project.slug}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-700">{project.category}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-700">{project.client}</span>
                    </td>
                    <td className="px-6 py-4">
                      {project.published ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                          <Eye className="h-3 w-3" />
                          Published
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
                          <EyeOff className="h-3 w-3" />
                          Draft
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to="/admin/proyectos/$projectId"
                          params={{ projectId: project.id.toString() }}
                          className="p-2 text-brand-blue-neon hover:bg-brand-blue-neon/10 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(project.id, project.title)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                          disabled={deleteMutation.isPending}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
