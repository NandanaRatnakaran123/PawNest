export type ModelName =
  | "scissors" | "house" | "ball" | "leash" | "stethoscope" | "foodBowl" | "waterBowl"
  | "bone" | "teddy" | "bed" | "collar" | "bottle" | "puppy" | "kitten" | "dog" | "cat";

export type SceneName =
  | "puppy" | "kitten" | "adult-dog" | "adult-cat" | "senior-pet";

export type Service = {
  /** 3D icon; without one, the emoji `icon` is shown. */
  model?: ModelName;
  slug: string;
  name: string;
  icon: string;
  summary: string;
  description: string;
  /** Starting price, in the currency set in `src/data/site.ts`. */
  priceFrom: number;
  unit: string;
  includes: string[];
  /** Photo (3:2) shown beside the details on the service page. */
  photo?: { src: string; alt: string };
  packages?: { name: string; price: number; includes: string[] }[];
};

export type FormState = {
  status: "idle" | "error" | "success";
  message?: string;
  errors?: Record<string, string>;
  /** Submitted values, echoed back so a failed form keeps what was typed. */
  values?: Record<string, string>;
  /** Changes on every submission; used to remount the fields. */
  submissionId?: number;
};
