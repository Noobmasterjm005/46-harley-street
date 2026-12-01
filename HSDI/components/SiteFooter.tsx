import Link from "next/link";
import { clinic, navLinks } from "@/lib/clinic";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <p className="footer-name">{clinic.name}</p>
        <address>{clinic.address[0]}<br />{clinic.address[1]}</address>
        <ul className="hours">
          {clinic.hours.map((h) => <li key={h}>{h}</li>)}
        </ul>
        <p><a href={clinic.phoneHref}>{clinic.phoneDisplay}</a></p>
        <p><a href={`mailto:${clinic.email}`}>{clinic.email}</a></p>
      </div>
      <nav aria-label="Footer">
        {navLinks.filter(([href]) => !href.includes("#")).map(([href, label]) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
      </nav>
      <div className="socials">
        {clinic.socials.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
      </div>
    </footer>
  );
}
