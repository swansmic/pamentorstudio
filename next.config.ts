import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.pamentorstudio.com" }],
        destination: "https://pamentorstudio.com/:path*",
        permanent: true,
      },
      // Admissions mentorship pathways and the apply page are hidden for now
      // while the site is repositioned. Page code is kept in app/; remove
      // these temporary (307) redirects to bring the pages back.
      { source: "/services", destination: "/", permanent: false },
      { source: "/services/:path*", destination: "/", permanent: false },
      { source: "/apply", destination: "/", permanent: false },
      // Admissions-focused FAQ, Student Q&A, and masterclass are also hidden.
      { source: "/faq", destination: "/", permanent: false },
      { source: "/student-qa", destination: "/", permanent: false },
      { source: "/masterclass", destination: "/", permanent: false },
      { source: "/masterclass/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
