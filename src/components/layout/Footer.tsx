import { cacheLife } from "next/cache";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Wave } from "@/components/ui/Wave";
import { navLinks, site } from "@/data/site";

export async function Footer() {
  "use cache";
  cacheLife("days");

  return (
    <footer className="mt-auto text-sm text-white/80">
      <Wave className="-mb-px text-foreground" />
      <div className="bg-foreground">
        <Container className="grid gap-8 py-10 sm:grid-cols-3">
          <div>
            <p className="text-xl font-bold text-white">🐾 {site.name}</p>
            <p className="mt-2 max-w-xs">{site.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <p className="font-bold text-white">Explore</p>
            <ul className="mt-2 space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-bold text-white">Visit or call</p>
            <ul className="mt-2 space-y-1">
              <li>{site.hours}</li>
              <li>{site.address}</li>
              <li>{site.phone}</li>
              <li>{site.email}</li>
            </ul>
          </div>
        </Container>
        <p className="border-t border-white/15 py-4 text-center">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
