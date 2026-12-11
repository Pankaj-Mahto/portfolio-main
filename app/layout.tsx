import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/hooks/useTheme";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pankajmahto.onrender.com"),
  title: "Pankaj Kumar Mahto — Full-Stack Developer",
  description:
    "Software Engineer and frontend developer specializing in Next.js, TypeScript, and React — building fast, interactive web experiences.",
  keywords: [
    "Pankaj Kumar Mahto",
    "Full-Stack Developer",
    "MERN Stack",
    "React Developer",
    "Node.js",
    "Portfolio",
  ],
  authors: [{ name: "Pankaj Kumar Mahto" }],
  icons: {
    icon: "/portfolio-icon.png",
  },
  openGraph: {
    title: "Pankaj Kumar Mahto — Full-Stack Developer",
    description:
      "Software Engineer — Next.js, TypeScript, React. Building fast, interactive web experiences.",
    type: "website",
    images: ["/images/hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#050505" },
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem("pkm-theme");
    var theme = saved || "dark";
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-body antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
