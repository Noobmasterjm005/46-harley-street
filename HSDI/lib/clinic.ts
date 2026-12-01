export const clinic = {
  name: "46 The Harley Street Implant Centre",
  phoneDisplay: "02045 535441",
  phoneHref: "tel:+442045535441",
  email: "info@harleystreetimplantcentre.co.uk",
  address: ["46 Harley Street", "London W1G 9PT"],
  hours: ["Mon–Fri: 9am–6pm", "Sat: 10am–6pm", "Sunday: closed"],
  socials: [
    ["YouTube", "https://www.youtube.com/@HarleyStreetImplantCentre"],
    ["Instagram", "https://www.instagram.com/harleystreetimplants/"],
    ["Facebook", "https://www.facebook.com/harleystreetimplantcentre/photos"],
  ],
} as const;

export const navLinks = [
  ["/", "Home"],
  ["/treatment", "Treatment"],
  ["/about", "About"],
  ["/course", "Course"],
  ["/#faq-heading", "FAQ"],
  ["/contact", "Contact"],
] as const;
