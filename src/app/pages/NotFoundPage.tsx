import { Link } from "react-router-dom";
import { SiteNav } from "../components/SiteNav";
import { SiteFooter } from "../components/SiteFooter";

const links = [
  { label: "Veterans evaluations", to: "/veterans-evaluations" },
  { label: "DOT SAP evaluations", to: "/dot-evaluations" },
  { label: "The labyrinth", to: "/labyrinths" },
  { label: "Blog", to: "/blog" },
];

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <SiteNav alwaysSolid />
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 pt-36 pb-24">
        <h1 className="text-4xl md:text-5xl leading-tight mb-5" style={{ fontFamily: "'Lora', serif", fontWeight: 500 }}>
          We couldn't find that page
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed mb-8">
          The link may be old or mistyped. These pages may have what you need, or call{" "}
          <a href="tel:3019563185" className="text-primary underline underline-offset-4">301-956-3185</a>.
        </p>
        <ul className="space-y-3 mb-10">
          {links.map(({ label, to }) => (
            <li key={to}><Link to={to} className="text-primary underline underline-offset-4">{label}</Link></li>
          ))}
        </ul>
        <a href="/#contact" className="inline-flex px-6 py-4 bg-primary text-primary-foreground text-xs tracking-widest uppercase hover:opacity-90">
          Contact Dr. Cherich
        </a>
      </main>
      <SiteFooter />
    </div>
  );
}
