import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import { AuthProvider } from "@/contexts/auth-context";
import { AppDataProvider } from "@/contexts/app-data-context";
import { ThemeProvider } from "@/themes/theme-provider";
import { buildAllThemesCss, THEME_INIT_SCRIPT } from "@/themes/theme-utils";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const allThemesCss = buildAllThemesCss();

export const metadata: Metadata = {
  title: "Ember Academy — Coaching Management & Student Tracking",
  description:
    "Centralized SaaS platform for managing coaching institutes, admissions, batches, attendance, fees, tests, and student progress.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={inter.variable}
      data-theme="ember-orange"
      data-mode="dark"
      suppressHydrationWarning
    >
      <head>
        <style
          id="ember-all-themes"
          dangerouslySetInnerHTML={{ __html: allThemesCss }}
        />
        <script
          id="ember-theme-init"
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <AuthProvider>
          <ThemeProvider>
            <AppDataProvider>
              {children}
              <Toaster
                position="top-right"
                toastOptions={{
                  style: {
                    border: "1px solid var(--border)",
                    background: "var(--popover)",
                    color: "var(--popover-foreground)",
                    fontSize: "13px",
                  },
                }}
              />
            </AppDataProvider>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
