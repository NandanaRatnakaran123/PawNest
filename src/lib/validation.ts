import { getService } from "@/data/services";
import { today } from "@/lib/format";

export const petTypes = ["Dog", "Cat", "Other"] as const;

type Values = Record<string, string>;

/** Reads the named text fields from a form, trimmed and length-capped. */
export function readFields(formData: FormData, names: readonly string[]): Values {
  return Object.fromEntries(
    names.map((name) => {
      const value = formData.get(name);
      return [name, typeof value === "string" ? value.trim().slice(0, 2000) : ""];
    }),
  );
}

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

function isRealDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export function validateBooking(values: Values) {
  const errors: Values = {};
  if (!values.ownerName) errors.ownerName = "Enter your name.";
  if (!isEmail(values.email)) errors.email = "Enter a valid email address.";
  if (!values.petName) errors.petName = "Enter your pet's name.";
  if (!(petTypes as readonly string[]).includes(values.petType)) {
    errors.petType = "Choose a pet type.";
  }
  if (!getService(values.service)) errors.service = "Choose a service.";
  if (!isRealDate(values.date) || values.date < today()) {
    errors.date = "Choose today or a later date.";
  }
  return errors;
}

export function validateContact(values: Values) {
  const errors: Values = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!isEmail(values.email)) errors.email = "Enter a valid email address.";
  if (values.message.length < 10) errors.message = "Write at least 10 characters.";
  return errors;
}
