import { ReactNode, useEffect } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useAuthStore } from "~/stores/authStore";
import { LayoutDashboard, FileText, Briefcase, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useTRPC } from "~/trpc/react";

interface AdminLayoutProps {
  children: ReactNode;
}

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Blog Posts", href: "/admin/blog", icon: FileText },
  { name: "Projects", href: "/admin/proyectos", icon: Briefcase },
  { name: "CV", href: "/admin/cv", icon: FileText },
];

export function AdminLayout({ children }: AdminLayoutProps) {
  const navigate = useNavigate();
  const authStore = useAuthStore();
  const router = useRouterState();
  const currentPath = router.location.pathname;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const trpc = useTRPC();

  // Verify token on mount to sync login state with server
  const verifyQuery = useQuery(
    trpc.verifyAdminToken.queryOptions({
      retry: false,
    })
  );

  useEffect(() => {
    if (verifyQuery.isSuccess) {
      authStore.setLoggedIn(true);
    } else if (verifyQuery.isError) {
      authStore.setLoggedIn(false);
      void navigate({ to: "/admin/login" });
    }
  }, [verifyQuery.isSuccess, verifyQuery.isError, authStore, navigate]);

  const logoutMutation = useMutation(
    trpc.adminLogout.mutationOptions({
      onSuccess: () => {
        authStore.logout();
        toast.success("Logged out successfully");
        void navigate({ to: "/admin/login" });
      },
      onError: (error) => {
        toast.error(`Logout failed: ${error.message}`);
      },
    })
  );

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  if (!authStore.isAuthenticated() || verifyQuery.isLoading) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Admin Header */}
      <header className="bg-brand-white-pure border-b border-gray-200 sticky top-0 z-50">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-8">
              <Link to="/admin" className="flex items-center">
                <span className="text-xl font-bold text-brand-black">
                  Admin<span className="text-brand-blue-neon">Panel</span>
                </span>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex md:items-center md:space-x-4">
                {navigation.map((item) => {
                  const isActive = currentPath === item.href || currentPath.startsWith(item.href + "/");
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-brand-blue-neon text-brand-white-pure"
                          : "text-brand-black hover:bg-gray-100"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-4">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:block text-sm text-gray-600 hover:text-brand-blue-neon"
              >
                View Site →
              </a>
              <button
                onClick={handleLogout}
                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-200 text-brand-black hover:bg-gray-300 transition-colors text-sm font-semibold"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>

              {/* Mobile menu button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-brand-black"
              >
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
            <div className="md:hidden pb-4 border-t border-gray-200 mt-2 pt-2">
              <div className="space-y-1">
                {navigation.map((item) => {
                  const isActive = currentPath === item.href || currentPath.startsWith(item.href + "/");
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold ${
                        isActive
                          ? "bg-brand-blue-neon text-brand-white-pure"
                          : "text-brand-black hover:bg-gray-100"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {item.name}
                    </Link>
                  );
                })}
                <a
                  href="/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  View Site →
                </a>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-200 text-brand-black hover:bg-gray-300 text-sm font-semibold"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
