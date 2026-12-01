import Link from "next/link";
import { clinic, navLinks } from "@/lib/clinic";

const icons: Record<string, React.ReactNode> = {
  YouTube: <path d="M4 8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zM10 9.5v5l5-2.5z" />,
  Instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.2" cy="6.8" r="0.6" />
    </>
  ),
  Facebook: <path d="M14 8h2V5h-2a4 4 0 0 0-4 4v2H8v3h2v6h3v-6h2.2l.8-3H13V9a1 1 0 0 1 1-1z" />,
};

const popular = [
  ["/treatments/dental-implants", "Dental implants"],
  ["/treatments/all-on-4", "All-on-4"],
  ["/treatments/zygomatic", "Zygomatic implants"],
  ["/treatments/sedation", "Sedation"],
  ["/treatments/emergency", "Emergency dentist"],
] as const;

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <div>
          <p className="footer-kicker">Free 30-minute implant consultation</p>
          <h2>Talk to Dr James about your teeth.</h2>
        </div>
        <div className="footer-cta-actions">
          <Link className="btn" href="/#enquire">Book a consultation</Link>
          <a className="footer-call" href={clinic.phoneHref}>or call {clinic.phoneDisplay}</a>
        </div>
      </div>

      <div className="footer-grid">
        <div className="footer-brand">
          <img src="/assets/logo-gold.png" alt={clinic.name} width={180} height={117} />
          <p>Implant and oral surgery care at number 46, led by Dr Anthony James. Over 4,000 implants placed.</p>
          <div className="footer-socials">
            {clinic.socials.map(([label, href]) => (
              <a key={label} href={href} aria-label={label}>
                <svg viewBox="0 0 24 24" aria-hidden="true">{icons[label]}</svg>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3>Visit</h3>
          <address>{clinic.address[0]}<br />{clinic.address[1]}</address>
          <ul className="hours">
            {clinic.hours.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </div>

        <nav aria-label="Popular treatments">
          <h3>Treatments</h3>
          {popular.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          <Link href="/treatment">All treatments and fees</Link>
        </nav>

        <nav aria-label="Footer">
          <h3>Clinic</h3>
          {navLinks.filter(([href]) => !href.includes("#")).map(([href, label]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
          <a href={`mailto:${clinic.email}`}>Email the clinic</a>
        </nav>
      </div>

      <div className="footer-bottom">
        <p>GDC-registered dentists · Nobel Biocare and Straumann implants · Bupa, Aviva and WPA accepted</p>
        <p>© {clinic.name}</p>
      </div>
    </footer>
  );
}
