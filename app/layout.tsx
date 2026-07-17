import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://angulabadrinath.vercel.app"),
  title: "Angula Badrinath | Full Stack Developer",
  description: "Full Stack Developer building scalable APIs, real-time applications, and AI-powered systems.",
  keywords: ["Full Stack Developer", "FastAPI", "React", "Node.js", "AI Systems", "Docker"],
  openGraph: {
    title: "Angula Badrinath | Full Stack Developer",
    description: "Scalable APIs, real-time applications, and AI-powered systems.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#050505" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
