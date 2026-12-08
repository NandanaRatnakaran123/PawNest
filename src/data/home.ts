import type { SceneName } from "@/types";

/** Home page content. Sample wording: edit to match the real business. */
export const lifeStages: { icon: string; name: string; scene: SceneName; text: string; service: string }[] = [
  { icon: "🐶", name: "Puppy", scene: "puppy", text: "First baths, vaccinations and gentle socialising.", service: "vet-visits" },
  { icon: "🐱", name: "Kitten", scene: "kitten", text: "Early health checks and calm, patient handling.", service: "vet-visits" },
  { icon: "🐕", name: "Adult dog", scene: "adult-dog", text: "Walks, play groups and regular coat care.", service: "daycare" },
  { icon: "🐈", name: "Adult cat", scene: "adult-cat", text: "Brushing, nail care and a calm session.", service: "grooming" },
  { icon: "🦴", name: "Senior pet", scene: "senior-pet", text: "Slower days and regular health check-ups.", service: "vet-visits" },
];

export const steps = [
  { title: "Choose a service", text: "Pick grooming, boarding, daycare, walks or a vet visit." },
  { title: "Send a request", text: "Tell us about your pet and the date you prefer." },
  { title: "We confirm", text: "We reply to arrange the time and answer your questions." },
];

export const faqs = [
  {
    question: "Is my booking confirmed as soon as I send it?",
    answer: "No. The form sends a request, and we contact you to confirm the date and time.",
  },
  {
    question: "Which pets do you look after?",
    answer: "Mostly dogs and cats. For other pets, choose Other and tell us more in the notes.",
  },
  {
    question: "What should I tell you before a visit?",
    answer: "Vaccination history, allergies, medication and anything that makes your pet nervous.",
  },
  {
    question: "Are the prices fixed?",
    answer: "Prices shown are starting prices. Size, coat and special needs can change the final amount.",
  },
];
