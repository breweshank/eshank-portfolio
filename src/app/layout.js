import { Inter } from "next/font/google";
import "./globals.css";
import clsx from "clsx";

import FireFliesBackground from "@/components/FireFliesBackground";
import Sound from "@/components/Sound";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: {
    template: "%s | Eshank Ryshabh Portfolio",
    default: "Eshank Ryshabh | AI Engineer & Robotics Developer",
  },

  description:
    "Portfolio of Eshank Ryshabh — AI Engineer, Robotics Developer, Computer Vision Researcher, and Autonomous Systems Enthusiast.",

  keywords: [
    "Eshank Ryshabh",
    "AI Engineer",
    "Robotics Developer",
    "Computer Vision",
    "Machine Learning",
    "Deep Learning",
    "YOLO",
    "TensorFlow",
    "OpenCV",
    "Next.js Portfolio",
    "Drone AI",
    "Arduino",
    "Raspberry Pi",
    "FastAPI",
    "LLM",
  ],

  authors: [
    {
      name: "Eshank Ryshabh",
      url: "https://github.com/breweshank",
    },
  ],

  creator: "Eshank Ryshabh",

  openGraph: {
    title: "Eshank Ryshabh Portfolio",

    description:
      "AI Engineer | Robotics Developer | Computer Vision Researcher",

    url: "https://github.com/breweshank",

    siteName: "Eshank Portfolio",

    locale: "en_US",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Eshank Ryshabh Portfolio",

    description:
      "AI Engineer | Robotics Developer | Computer Vision Researcher",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body
        className={clsx(
          inter.variable,
          "bg-background text-foreground font-inter overflow-x-hidden"
        )}
      >

        {/* Main Website */}
        {children}

        {/* Background Animation */}
        <FireFliesBackground />

        {/* Sound Component */}
        <Sound />

        {/* Modal Root */}
        <div id="my-modal" />

      </body>

    </html>
  );
}