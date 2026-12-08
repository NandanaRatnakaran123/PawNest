/** Business details. The contact values are placeholders: replace before launch. */
export const site = {
  name: "PawNest",
  tagline: "A cosy home for happy pets",
  description:
    "PawNest offers grooming, boarding, daycare, dog walking, vet visits and pet accessories.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "hello@pawnest.example",
  phone: "+91 00000 00000",
  address: "Your street address, Your city",
  hours: "Mon to Sat, 8:00 to 19:00",
  currency: "INR",
  locale: "en-IN",
  timeZone: "Asia/Kolkata",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Pet shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
