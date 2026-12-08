"use client";

import { useActionState } from "react";
import { Input, Textarea } from "@/components/forms/Field";
import { FormMessage } from "@/components/forms/FormMessage";
import { Button } from "@/components/ui/Button";
import { sendMessage } from "@/lib/actions/contact";
import type { FormState } from "@/types";

const initialState: FormState = { status: "idle" };

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initialState);
  const { errors = {}, values = {} } = state;

  return (
    <form action={action} className="space-y-4">
      <div key={state.submissionId} className="space-y-4">
        <Input label="Your name" name="name" autoComplete="name" required defaultValue={values.name} error={errors.name} />
        <Input label="Email" name="email" type="email" autoComplete="email" required defaultValue={values.email} error={errors.email} />
        <Textarea label="Message" name="message" required minLength={10} defaultValue={values.message} error={errors.message} />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Sending..." : "Send message"}
      </Button>
      <FormMessage state={state} />
    </form>
  );
}
