import { PROFILE, PROJECTS } from "@/data/portfolio";

/**
 * Emits Schema.org JSON-LD graph (ProfilePage + Person + WebSite + SoftwareApplication list)
 * to strengthen search identity for "Ayaan Ali", "Mohammad Ayaan Ali", "codewithayaan",
 * and shipped 3D / SaaS engineering builds.
 */
export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://codewithayaan.vercel.app/#website",
        url: PROFILE.portfolioUrl,
        name: "Code With Ayaan (codewithayaan) — Mohammad Ayaan Ali Portfolio",
        alternateName: [
          "codewithayaan",
          "Code With Ayaan",
          "CodeWithAyaan",
          "code with ayaan",
          "codewithayan",
          "code with ayan",
          "Ayaan Ali Portfolio",
          "Ayan Ali Portfolio",
          "AyaanAli73",
          "Mohammad Ayaan Ali",
          "Mohammad Ayan Ali",
          "Md Ayaan Ali",
          "Md Ayan Ali",
          "Ayaan Ali Jodhpur",
          "Ayaan Ali Rajasthan",
          "Ayaan Ali MAUJ",
          "Ayaan Ali Full Stack Developer",
          "Ayaan Ali Software Engineer",
          "Ayaan Ali 3D Web Engineer",
        ],
        description: PROFILE.tagline,
        inLanguage: "en-US",
        publisher: { "@id": "https://codewithayaan.vercel.app/#person" },
      },
      {
        "@type": "ProfilePage",
        "@id": "https://codewithayaan.vercel.app/#profilepage",
        url: PROFILE.portfolioUrl,
        name: "Code With Ayaan (codewithayaan) — Ayaan Ali | Full Stack Developer",
        alternateName: ["codewithayaan", "Code With Ayaan", "Ayaan Ali", "Ayan Ali"],
        mainEntity: { "@id": "https://codewithayaan.vercel.app/#person" },
      },
      {
        "@type": "Person",
        "@id": "https://codewithayaan.vercel.app/#person",
        name: PROFILE.name,
        alternateName: [
          "Ayaan Ali",
          "Ayaan",
          "Ayan",
          "Ayan Ali",
          "Mohammad Ayan Ali",
          "Md Ayaan Ali",
          "Md Ayan Ali",
          "codewithayaan",
          "Code With Ayaan",
          "CodeWithAyaan",
          "codewithayan",
          "Code With Ayan",
          "AyaanAli73",
        ],
        givenName: "Ayaan",
        familyName: "Ali",
        url: PROFILE.portfolioUrl,
        image: `${PROFILE.portfolioUrl}/images/ayaan-face.png`,
        jobTitle: "Full Stack Developer & 3D Web Engineer",
        description:
          "Mohammad Ayaan Ali (Ayaan Ali / codewithayaan — Code With Ayaan) is a Full Stack Developer and B.Tech Computer Science student at Maulana Azad University, Jodhpur (MAUJ), building Next.js web apps, multi-branch SaaS systems, and Three.js / WebGL simulators.",
        email: `mailto:${PROFILE.email}`,
        telephone: "+918619223289",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jodhpur",
          addressRegion: "Rajasthan",
          addressCountry: "IN",
        },
        sameAs: [
          PROFILE.githubUrl,
          PROFILE.linkedinUrl,
          PROFILE.portfolioUrl,
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Maulana Azad University, Jodhpur",
          alternateName: "MAUJ",
          description:
            "Bachelor of Technology (B.Tech) in Computer Science & Engineering (2023 — 2027)",
        },
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "JavaScript",
          "Three.js",
          "WebGL",
          "GPU Path Tracing",
          "Node.js",
          "Python",
          "FastAPI",
          "PostgreSQL",
          "Firebase",
          "Redis",
          "Tailwind CSS",
          "Full Stack Web Development",
        ],
      },
      {
        "@type": "ItemList",
        "@id": "https://codewithayaan.vercel.app/#projects",
        name: "Projects Built by Ayaan Ali (Mohammad Ayaan Ali)",
        itemListElement: PROJECTS.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.title,
            description: project.summary,
            applicationCategory: project.category,
            operatingSystem: "Web Browser",
            author: { "@id": "https://codewithayaan.vercel.app/#person" },
            ...(project.liveUrl ? { url: project.liveUrl } : {}),
            ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
