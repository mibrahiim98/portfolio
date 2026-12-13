import { profile } from "@/data/profile";
import { Container } from "@/components/ui/Container";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

/**
 * Grid placement on a 6-column desktop grid: rows of three cards, and when the
 * last row is short its cards stretch so the grid never leaves an empty cell.
 * On the 2-column tablet grid an odd last card spans the full width.
 */
function cardSpan(index: number, total: number): string {
  const lastRowCount = total % 3;
  const inLastRow = lastRowCount !== 0 && index >= total - lastRowCount;
  const desktop = !inLastRow ? "lg:col-span-2" : lastRowCount === 2 ? "lg:col-span-3" : "lg:col-span-6";
  const tablet = total % 2 === 1 && index === total - 1 ? "md:col-span-2" : "";
  return `${desktop} ${tablet}`;
}

export function Highlights() {
  return (
    <section id="highlights" className="py-24 sm:py-32">
      <SectionHeading index={2} title="Highlights" tagline="Key contributions" />

      <div className="mt-12 flex flex-col gap-2" aria-hidden>
        <Marquee items={profile.marquee.primary} />
        <Marquee items={profile.marquee.secondary} variant="outline" reverse />
      </div>

      <Container className="mt-16">
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-6">
          {profile.highlights.map((item, i) => (
            <Reveal
              key={item.title}
              as="li"
              delay={(i % 3) * 100}
              className={`flex flex-col bg-bg p-8 ${cardSpan(i, profile.highlights.length)}`}
            >
              <span className="label-mono text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-2xl font-bold leading-tight">{item.title}</h3>
              <p className="mt-4 flex-1 leading-relaxed text-muted">{item.description}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <li key={tag}>
                    <Tag>{tag}</Tag>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
