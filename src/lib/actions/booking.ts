"use server";

import { saveSubmission } from "@/lib/storage";
import { readFields, validateBooking } from "@/lib/validation";
import type { FormState } from "@/types";

const fields = [
  "ownerName",
  "email",
  "petName",
  "petType",
  "service",
  "date",
  "notes",
] as const;

export async function createBooking(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = readFields(formData, fields);
  const errors = validateBooking(values);
  const submissionId = Date.now();

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please fix the fields below.", errors, values, submissionId };
  }

  try {
    await saveSubmission("bookings", values);
  } catch (error) {
    console.error("Could not save booking", error);
    return { status: "error", message: "We could not save your request. Please try again.", values, submissionId };
  }

  return {
    status: "success",
    message: `Thanks! We received the booking request for ${values.petName}.`,
    submissionId,
  };
}
