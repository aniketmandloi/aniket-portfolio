import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  axes: ["wdth"],
});

const title = "Aniket Mandloi, Software Engineer";
const description =
  "Aniket Mandloi builds web and mobile products end to end with TypeScript, React Native, Next.js and Postgres. See the projects and experience.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  authors: [{ name: "Aniket Mandloi" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={sans.variable}>
      <body className="bg-ground font-sans text-ink">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
