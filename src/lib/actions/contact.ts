"use server";

import { saveSubmission } from "@/lib/storage";
import { readFields, validateContact } from "@/lib/validation";
import type { FormState } from "@/types";

export async function sendMessage(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = readFields(formData, ["name", "email", "message"]);
  const errors = validateContact(values);
  const submissionId = Date.now();

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please fix the fields below.", errors, values, submissionId };
  }

  try {
    await saveSubmission("messages", values);
  } catch (error) {
    console.error("Could not save message", error);
    return { status: "error", message: "We could not send your message. Please try again.", values, submissionId };
  }

  return { status: "success", message: "Thanks! We received your message.", submissionId };
}
