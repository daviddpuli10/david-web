import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTRPC } from "~/trpc/react";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useAuthStore } from "~/stores/authStore";
import { LogIn, Shield } from "lucide-react";
import { useEffect } from "react";

export const Route = createFileRoute("/admin/login/")({
  component: AdminLoginPage,
});

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

function AdminLoginPage() {
  const navigate = useNavigate();
  const trpc = useTRPC();
  const authStore = useAuthStore();

  // Redirect if already logged in
  useEffect(() => {
    if (authStore.isAuthenticated()) {
      void navigate({ to: "/admin" });
    }
  }, [authStore, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const loginMutation = useMutation(
    trpc.adminLogin.mutationOptions({
      onSuccess: () => {
        authStore.setLoggedIn(true);
        toast.success("Login successful!");
        void navigate({ to: "/admin" });
      },
      onError: (error) => {
        toast.error(`Login failed: ${error.message}`);
      },
    })
  );

  const onSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-blue-dark to-brand-blue-neon flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-brand-white-pure rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-blue-neon/10 rounded-full mb-4">
              <Shield className="h-8 w-8 text-brand-blue-neon" />
            </div>
            <h1 className="text-3xl font-bold text-brand-black mb-2">Admin Login</h1>
            <p className="text-gray-600">Sign in to manage your content</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-semibold text-brand-black mb-2"
              >
                Username
              </label>
              <input
                id="username"
                type="text"
                {...register("username")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
                placeholder="Enter your username"
              />
              {errors.username && (
                <p className="mt-2 text-sm text-red-600">{errors.username.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-brand-black mb-2"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                {...register("password")}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-blue-neon focus:outline-none transition-colors"
                placeholder="Enter your password"
              />
              {errors.password && (
                <p className="mt-2 text-sm text-red-600">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loginMutation.isPending}
              className="w-full bg-brand-blue-neon text-brand-white-pure px-6 py-3 rounded-lg font-bold hover:bg-brand-blue-dark transition-colors disabled:bg-gray-400 flex items-center justify-center gap-2"
            >
              {loginMutation.isPending ? (
                <>Signing in...</>
              ) : (
                <>
                  <LogIn className="h-5 w-5" />
                  Sign In
                </>
              )}
            </button>
          </form>
        </div>

        <div className="text-center mt-6">
          <a
            href="/"
            className="text-brand-white-pure hover:text-brand-white-off transition-colors"
          >
            ← Back to website
          </a>
        </div>
      </div>
    </div>
  );
}
