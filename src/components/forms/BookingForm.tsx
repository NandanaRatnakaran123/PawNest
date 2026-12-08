"use client";

import { useActionState } from "react";
import { Input, Select, Textarea } from "@/components/forms/Field";
import { FormMessage } from "@/components/forms/FormMessage";
import { Button } from "@/components/ui/Button";
import { createBooking } from "@/lib/actions/booking";
import { petTypes } from "@/lib/validation";
import type { FormState, Service } from "@/types";

const initialState: FormState = { status: "idle" };

type Props = {
  services: Pick<Service, "slug" | "name">[];
  defaultService?: string;
  minDate: string;
};

export function BookingForm({ services, defaultService = "", minDate }: Props) {
  const [state, action, pending] = useActionState(createBooking, initialState);
  const { errors = {}, values = {} } = state;

  return (
    <form action={action} className="max-w-xl space-y-4">
      <div key={state.submissionId} className="space-y-4">
        <Input label="Your name" name="ownerName" autoComplete="name" required defaultValue={values.ownerName} error={errors.ownerName} />
        <Input label="Email" name="email" type="email" autoComplete="email" required defaultValue={values.email} error={errors.email} />
        <Input label="Pet's name" name="petName" required defaultValue={values.petName} error={errors.petName} />
        <Select label="Pet type" name="petType" required defaultValue={values.petType ?? ""} error={errors.petType}>
          <option value="" disabled>Choose one</option>
          {petTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </Select>
        <Select label="Service" name="service" required defaultValue={values.service ?? defaultService} error={errors.service}>
          <option value="" disabled>Choose a service</option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>{service.name}</option>
          ))}
        </Select>
        <Input label="Preferred date" name="date" type="date" min={minDate} required defaultValue={values.date} error={errors.date} />
        <Textarea label="Notes (optional)" name="notes" defaultValue={values.notes} />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Sending..." : "Request booking"}
      </Button>
      <FormMessage state={state} />
    </form>
  );
}
