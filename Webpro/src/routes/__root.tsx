import { Outlet, createRootRouteWithContext, useRouter, HeadContent, Scripts } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Background } from "@/components/site/Background";
import { Cursor } from "@/components/site/Cursor";
import { AuthProvider } from "@/hooks/use-auth";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-4">
      <div className="text-center">
        <h1 className="font-display text-[10rem] font-black leading-none text-gradient">404</h1>
        <p className="mt-2 text-lg text-muted-foreground">This dimension doesn't exist.</p>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-aurora px-6 py-3 font-semibold text-white glow-violet">
          Return Home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="glass-strong max-w-md rounded-2xl p-8 text-center">
        <h1 className="font-display text-2xl font-bold">Something glitched</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 rounded-full bg-aurora px-5 py-2.5 text-sm font-semibold text-white"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "VELUNEX — Cinematic Portfolio of a Designer & Developer" },
      { name: "description", content: "VELUNEX is the portfolio of an entrepreneur, designer and web developer crafting cinematic interfaces, brands and digital products." },
      { name: "theme-color", content: "#0a0a1a" },
      { property: "og:title", content: "VELUNEX — Cinematic Portfolio of a Designer & Developer" },
      { property: "og:description", content: "VELUNEX is the portfolio of an entrepreneur, designer and web developer crafting cinematic interfaces, brands and digital products." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "VELUNEX — Cinematic Portfolio of a Designer & Developer" },
      { name: "twitter:description", content: "VELUNEX is the portfolio of an entrepreneur, designer and web developer crafting cinematic interfaces, brands and digital products." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/bf0a7684-67fe-4021-9489-8137a94d1b8d" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/bf0a7684-67fe-4021-9489-8137a94d1b8d" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Background />
        <Cursor />
        <Navbar />
        <main className="relative z-10 pt-24">
          <Outlet />
        </main>
        <Footer />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}
