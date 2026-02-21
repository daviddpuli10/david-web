import { Mail, Linkedin, Github, MapPin, Phone, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTRPC } from "~/trpc/react";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

const contactFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export function ContactarContent() {
  const trpc = useTRPC();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const submitMutation = useMutation(
    trpc.submitContactForm.mutationOptions({
      onSuccess: () => {
        toast.success("Message sent successfully! We'll respond soon.");
        reset();
      },
      onError: (error) => {
        toast.error(`Error sending message: ${error.message}`);
      },
    })
  );

  const onSubmit = (data: ContactFormData) => {
    submitMutation.mutate(data);
  };

  return (
    <div id="contactar">
      {/* Hero Section */}
      <section className="bg-brand-navy text-brand-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-serif font-bold mb-6">Contact</h1>
          <p className="text-xl text-brand-off-white max-w-3xl font-sans">
            Interested in investment research, financial modeling, or just want to connect? I'm always open to conversations about markets and opportunities.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 bg-brand-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <h2 className="text-3xl font-serif font-bold text-brand-navy mb-8">
                Contact Information
              </h2>

              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-green/10 p-3 rounded-lg flex-shrink-0">
                    <Mail className="h-6 w-6 text-brand-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-navy mb-1">Email</h3>
                    <a
                      href="mailto:contact@davidpulido.com"
                      className="text-brand-text-secondary hover:text-brand-green transition-colors"
                    >
                      contact@davidpulido.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-brand-green/10 p-3 rounded-lg flex-shrink-0">
                    <Phone className="h-6 w-6 text-brand-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-navy mb-1">Phone</h3>
                    <a
                      href="tel:+34912345678"
                      className="text-brand-text-secondary hover:text-brand-green transition-colors"
                    >
                      +34 91 234 56 78
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-brand-green/10 p-3 rounded-lg flex-shrink-0">
                    <MapPin className="h-6 w-6 text-brand-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-navy mb-1">Location</h3>
                    <p className="text-brand-text-secondary">
                      Madrid, Spain
                      <br />
                      Available for remote consultations
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-brand-off-white p-6 rounded-xl">
                <h3 className="text-xl font-serif font-bold text-brand-navy mb-4">Social Media</h3>
                <div className="flex gap-4">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand-white p-3 rounded-lg hover:bg-brand-green hover:text-brand-white transition-all duration-200 text-brand-navy"
                  >
                    <Linkedin className="h-6 w-6" />
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand-white p-3 rounded-lg hover:bg-brand-green hover:text-brand-white transition-all duration-200 text-brand-navy"
                  >
                    <Github className="h-6 w-6" />
                  </a>
                  <a
                    href="mailto:contact@davidpulido.com"
                    className="bg-brand-white p-3 rounded-lg hover:bg-brand-green hover:text-brand-white transition-all duration-200 text-brand-navy"
                  >
                    <Mail className="h-6 w-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-brand-off-white p-8 lg:p-10 rounded-xl shadow-lg">
                <h2 className="text-3xl font-serif font-bold text-brand-navy mb-6">
                  Send Me a Message
                </h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-brand-navy mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      {...register("name")}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-green focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="mt-2 text-sm text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-brand-navy mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      {...register("email")}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-green focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                    {errors.email && (
                      <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-semibold text-brand-navy mb-2"
                    >
                      Subject *
                    </label>
                    <input
                      id="subject"
                      type="text"
                      {...register("subject")}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-green focus:outline-none transition-colors"
                      placeholder="How can I help you?"
                    />
                    {errors.subject && (
                      <p className="mt-2 text-sm text-red-600">{errors.subject.message}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-brand-navy mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      {...register("message")}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-brand-green focus:outline-none transition-colors resize-none"
                      placeholder="Describe your project or inquiry..."
                    />
                    {errors.message && (
                      <p className="mt-2 text-sm text-red-600">{errors.message.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitMutation.isPending}
                    className="button-primary w-full flex items-center justify-center gap-2 text-lg"
                  >
                    {submitMutation.isPending ? (
                      <>Sending...</>
                    ) : (
                      <>
                        Send Message <Send className="h-5 w-5" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
