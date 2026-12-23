import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "LearnX — Learn Anything. Build Everything.",
  description: "Free coding education for everyone. Learn HTML, CSS, JavaScript, Python and C.",
  manifest: "/manifest.webmanifest",
  themeColor: "#0a0d12"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}