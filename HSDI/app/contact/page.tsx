import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact", description: "Visit 46 Harley Street, London W1G 9PT. Call 02045 535441 or email info@harleystreetimplantcentre.co.uk." };

export default function Page() {
  return (
    <main id="main">
    
        <section className="section contact" aria-labelledby="contact-heading">
          <div className="contact-grid">
            <div>
              <h1 id="contact-heading">Visit the clinic</h1>
              <span className="rule" aria-hidden="true"></span>
              <ul className="contact-list">
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.2" /></svg>
                  <address>46 Harley Street<br />London W1G 9PT<br />United Kingdom</address>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="M12 8v5l3 2" /></svg>
                  <ul className="hours">
                    <li>Mon–Fri: 9am–6pm</li>
                    <li>Sat: 10am–6pm</li>
                    <li>Sunday: closed</li>
                  </ul>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h3l2 4-2 1a12 12 0 0 0 6 6l1-2 4 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 2-2z" /></svg>
                  <a href="tel:+442045535441">02045 535441</a>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M4 7l8 6 8-6" /></svg>
                  <a href="mailto:info@harleystreetimplantcentre.co.uk">info@harleystreetimplantcentre.co.uk</a>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="12" r="3" /><circle cx="17" cy="8" r="3" /><circle cx="17" cy="16" r="3" /><path d="M9.5 10.5l5-2M9.5 13.5l5 2" /></svg>
                  <div className="socials">
                    <a href="https://www.youtube.com/@HarleyStreetImplantCentre">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" /><path d="M10 9.5v5l5-2.5z" /></svg>
                      YouTube
                    </a>
                    <a href="https://www.instagram.com/harleystreetimplants/">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.5" /><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" /></svg>
                      Instagram
                    </a>
                    <a href="https://www.facebook.com/harleystreetimplantcentre/photos">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h2V5h-2a4 4 0 0 0-4 4v2H8v3h2v6h3v-6h2.2l.8-3H13V9a1 1 0 0 1 1-1z" /></svg>
                      Facebook
                    </a>
                  </div>
                </li>
              </ul>
              <p className="contact-actions"><a className="btn" href="tel:+442045535441">Book a consultation</a><a className="quiet" href="mailto:info@harleystreetimplantcentre.co.uk">Or email the clinic</a></p>
            </div>
            <iframe className="map" title="Map showing 46 Harley Street, London" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=51.5188655,-0.1466722&z=17&output=embed"></iframe>
          </div>
        </section>
      
    </main>
  );
}
