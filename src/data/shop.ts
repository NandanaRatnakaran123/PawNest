import type { ModelName } from "@/types";

type Product = { icon: string; name: string; detail: string; price: number };

type ShopCategory = { slug: string; icon: string; name: string; model: ModelName; products: Product[] };

/** Products sold in store. Sample names and prices: replace them with the real stock. */
export const shopCategories: ShopCategory[] = [
  {
    slug: "food",
    icon: "🍖",
    name: "Food and treats",
    model: "foodBowl",
    products: [
      { icon: "🐶", name: "Adult dog dry food", detail: "Chicken and rice, 3 kg", price: 899 },
      { icon: "🍼", name: "Puppy starter food", detail: "Small bites, 1.2 kg", price: 449 },
      { icon: "🐟", name: "Wet cat food", detail: "Tuna in gravy, pack of 12", price: 540 },
      { icon: "🦴", name: "Chew sticks", detail: "Dental treats, pack of 10", price: 249 },
    ],
  },
  {
    slug: "toys",
    icon: "🧸",
    name: "Toys",
    model: "teddy",
    products: [
      { icon: "🧵", name: "Rope tug toy", detail: "Knotted cotton rope", price: 199 },
      { icon: "🎾", name: "Fetch balls", detail: "Pack of 3", price: 179 },
      { icon: "🐈", name: "Cat teaser wand", detail: "Feathers with a bell", price: 149 },
      { icon: "🧸", name: "Soft plush toy", detail: "Squeaks when pressed", price: 299 },
    ],
  },
  {
    slug: "beds",
    icon: "🛏️",
    name: "Beds and carriers",
    model: "bed",
    products: [
      { icon: "🛏️", name: "Round soft bed", detail: "Washable cover, medium", price: 1299 },
      { icon: "🧺", name: "Travel carrier", detail: "For cats and small dogs", price: 1499 },
      { icon: "🟫", name: "Cooling mat", detail: "For warm days", price: 699 },
      { icon: "🧶", name: "Fleece blanket", detail: "Soft and easy to wash", price: 349 },
    ],
  },
  {
    slug: "collars",
    icon: "🦮",
    name: "Collars and leashes",
    model: "collar",
    products: [
      { icon: "⭕", name: "Nylon collar", detail: "Adjustable, three sizes", price: 249 },
      { icon: "🦮", name: "Padded harness", detail: "Reflective straps", price: 799 },
      { icon: "➰", name: "Walking leash", detail: "1.5 m with padded handle", price: 349 },
      { icon: "🏷️", name: "Name tag", detail: "Engraved with your number", price: 199 },
    ],
  },
  {
    slug: "grooming-care",
    icon: "🧴",
    name: "Grooming care",
    model: "bottle",
    products: [
      { icon: "🧴", name: "Gentle shampoo", detail: "For dogs and cats, 250 ml", price: 329 },
      { icon: "🖌️", name: "Slicker brush", detail: "Removes loose fur", price: 279 },
      { icon: "✂️", name: "Nail clippers", detail: "With safety guard", price: 229 },
      { icon: "🛡️", name: "Tick and flea spray", detail: "200 ml", price: 399 },
    ],
  },
  {
    slug: "bowls",
    icon: "🥣",
    name: "Bowls and hygiene",
    model: "waterBowl",
    products: [
      { icon: "🥣", name: "Steel feeding bowl", detail: "Non-slip base", price: 249 },
      { icon: "💧", name: "Water dispenser", detail: "Refills itself, 2 L", price: 649 },
      { icon: "📥", name: "Cat litter tray", detail: "High sides, with scoop", price: 499 },
      { icon: "🧻", name: "Pet wipes", detail: "Pack of 80", price: 199 },
    ],
  },
];
