import { createFileRoute, Link } from "@tanstack/react-router";
import { useTRPC } from "~/trpc/react";
import { useQuery } from "@tanstack/react-query";
import { FileText, Briefcase, Plus, Eye, EyeOff } from "lucide-react";
import { SectionVisibilitySettings } from "~/components/SectionVisibilitySettings";

export const Route = createFileRoute("/admin/")({
  component: AdminDashboardPage,
});

function AdminDashboardPage() {
  const trpc = useTRPC();

  const blogPostsQuery = useQuery(trpc.listBlogPosts.queryOptions());
  const projectsQuery = useQuery(trpc.listProjects.queryOptions());

  const blogPosts = blogPostsQuery.data || [];
  const projects = projectsQuery.data || [];

  const blogStats = {
    total: blogPosts.length,
    published: blogPosts.filter((p) => p.published).length,
    drafts: blogPosts.filter((p) => !p.published).length,
  };

  const projectStats = {
    total: projects.length,
    published: projects.filter((p) => p.published).length,
    drafts: projects.filter((p) => !p.published).length,
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-brand-black mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome to your admin panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Blog Posts Card */}
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-brand-blue-neon/10 p-3 rounded-lg">
                <FileText className="h-6 w-6 text-brand-blue-neon" />
              </div>
              <h2 className="text-xl font-bold text-brand-black">Blog Posts</h2>
            </div>
            <Link
              to="/admin/blog/new"
              className="bg-brand-blue-neon text-brand-white-pure px-4 py-2 rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors flex items-center gap-2 text-sm"
            >
              <Plus className="h-4 w-4" />
              New
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-brand-blue-neon">{blogStats.total}</p>
              <p className="text-sm text-gray-600">Total</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">{blogStats.published}</p>
              <p className="text-sm text-gray-600 flex items-center justify-center gap-1">
                <Eye className="h-3 w-3" />
                Published
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-600">{blogStats.drafts}</p>
              <p className="text-sm text-gray-600 flex items-center justify-center gap-1">
                <EyeOff className="h-3 w-3" />
                Drafts
              </p>
            </div>
          </div>

          <Link
            to="/admin/blog"
            className="block w-full text-center py-2 border-2 border-brand-blue-neon text-brand-blue-neon rounded-lg font-semibold hover:bg-brand-blue-neon hover:text-brand-white-pure transition-colors"
          >
            Manage Blog Posts
          </Link>
        </div>

        {/* Projects Card */}
        <div className="bg-brand-white-pure rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-brand-blue-neon/10 p-3 rounded-lg">
                <Briefcase className="h-6 w-6 text-brand-blue-neon" />
              </div>
              <h2 className="text-xl font-bold text-brand-black">Projects</h2>
            </div>
            <Link
              to="/admin/proyectos/new"
              className="bg-brand-blue-neon text-brand-white-pure px-4 py-2 rounded-lg font-semibold hover:bg-brand-blue-dark transition-colors flex items-center gap-2 text-sm"
            >
              <Plus className="h-4 w-4" />
              New
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <p className="text-3xl font-bold text-brand-blue-neon">{projectStats.total}</p>
              <p className="text-sm text-gray-600">Total</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">{projectStats.published}</p>
              <p className="text-sm text-gray-600 flex items-center justify-center gap-1">
                <Eye className="h-3 w-3" />
                Published
              </p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-600">{projectStats.drafts}</p>
              <p className="text-sm text-gray-600 flex items-center justify-center gap-1">
                <EyeOff className="h-3 w-3" />
                Drafts
              </p>
            </div>
          </div>

          <Link
            to="/admin/proyectos"
            className="block w-full text-center py-2 border-2 border-brand-blue-neon text-brand-blue-neon rounded-lg font-semibold hover:bg-brand-blue-neon hover:text-brand-white-pure transition-colors"
          >
            Manage Projects
          </Link>
        </div>
      </div>

      {/* Section Visibility Settings */}
      <div className="mb-8">
        <SectionVisibilitySettings />
      </div>

      {/* Quick Actions */}
      <div className="bg-brand-white-pure rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-brand-black mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            to="/admin/blog/new"
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-brand-blue-neon hover:bg-brand-blue-neon/5 transition-all"
          >
            <Plus className="h-5 w-5 text-brand-blue-neon" />
            <div>
              <p className="font-semibold text-brand-black">Create Blog Post</p>
              <p className="text-sm text-gray-600">Write a new article</p>
            </div>
          </Link>
          <Link
            to="/admin/proyectos/new"
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-brand-blue-neon hover:bg-brand-blue-neon/5 transition-all"
          >
            <Plus className="h-5 w-5 text-brand-blue-neon" />
            <div>
              <p className="font-semibold text-brand-black">Create Project</p>
              <p className="text-sm text-gray-600">Add a new portfolio project</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
