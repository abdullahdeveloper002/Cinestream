import { Outfit } from "next/font/google";
import { SmoothScrollProvider } from "@/shared/providers/SmoothScrollProvider";
import { MotionProvider } from "@/shared/providers/MotionProvider";
import { siteConfig } from "@/shared/config/site";
import { THEME_INIT_SCRIPT } from "@/shared/lib/theme";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  title: {
    default: `${siteConfig.name} · ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export const viewport = {
  themeColor: "#0e0f12",
};

export default function RootLayout({ children }) {
  return (
    // data-theme is set by THEME_INIT_SCRIPT before hydration
    <html lang="en" className={`${outfit.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-dvh overflow-x-clip bg-canvas">
        <MotionProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
