import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Slack Thread Archiver – Auto-archive Slack threads by keywords",
  description: "Automatically archives Slack threads containing specific keywords or patterns to dedicated channels. Perfect for engineering teams and product managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="032d4ff8-85ad-4216-9500-13c0d4ebc983"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
