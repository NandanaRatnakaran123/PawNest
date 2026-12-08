import type { Service } from "@/types";

/** Sample services and prices: edit to match the real business. */
export const services: Service[] = [
  {
    slug: "grooming",
    model: "scissors",
    name: "Grooming",
    icon: "✂️",
    summary: "Bath, brush, trim and nail care.",
    description:
      "A calm, one-to-one grooming session suited to your pet's coat and temperament.",
    priceFrom: 699,
    unit: "per session",
    photo: { src: "/images/services/grooming-salon.jpg", alt: "A groomer trimming a Shih Tzu with scissors" },
    includes: ["Bath and blow dry", "Coat trim", "Nail clipping", "Ear cleaning"],
    packages: [
      { name: "Bath and brush", price: 699, includes: ["Bath and blow dry", "Brushing", "Ear cleaning"] },
      { name: "Full groom", price: 1299, includes: ["Everything in Bath and brush", "Coat trim", "Nail clipping"] },
      { name: "Tick and flea care", price: 999, includes: ["Medicated bath", "Coat check", "Aftercare advice"] },
    ],
  },
  {
    slug: "boarding",
    model: "house",
    photo: { src: "/images/services/boarding-dogs-cat.jpg", alt: "Two dogs and a cat relaxing together on a soft bed" },
    name: "Boarding",
    icon: "🏡",
    summary: "Overnight stays while you are away.",
    description:
      "Comfortable overnight care with regular meals, play time and updates for you.",
    priceFrom: 599,
    unit: "per night",
    includes: ["Private sleeping space", "Meals on your schedule", "Daily photo update"],
  },
  {
    slug: "daycare",
    model: "ball",
    name: "Daycare",
    icon: "🎾",
    summary: "Supervised play and rest during the day.",
    description:
      "A full day of supervised play, socialising and quiet time for dogs and cats.",
    priceFrom: 399,
    unit: "per day",
    photo: { src: "/images/services/daycare-carer.jpg", alt: "A smiling carer sitting with two happy dogs" },
    includes: ["Supervised play groups", "Rest breaks", "Fresh water and treats"],
  },
  {
    slug: "dog-walking",
    model: "leash",
    name: "Dog Walking",
    icon: "🐕",
    summary: "Neighbourhood walks, solo or in small groups.",
    description:
      "Reliable walks that fit your dog's energy level, with pick-up and drop-off.",
    priceFrom: 199,
    unit: "per walk",
    photo: { src: "/images/services/dog-walker-path.jpg", alt: "A dog walker leading a group of dogs along a path" },
    includes: ["Pick-up and drop-off", "30 minute walk", "Walk summary"],
  },
  {
    slug: "vet-visits",
    model: "stethoscope",
    name: "Vet Visits",
    icon: "🩺",
    summary: "Check-ups, vaccinations and health advice.",
    description:
      "Routine check-ups and vaccinations with a visiting veterinarian.",
    priceFrom: 499,
    unit: "per visit",
    photo: { src: "/images/services/vet-checkup.jpg", alt: "Two vets examining a dog on a table" },
    includes: ["Health check", "Vaccination review", "Care advice"],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
