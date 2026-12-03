"use server";

import { redirect } from "next/navigation";
import type { ActionResponse } from "@/lib/types";
import type { CartItem } from "../../shop/types";
import type { Currency } from "../../lib/currency";
import { EMAIL_PATTERN, FIELD_LABELS, REQUIRED_FIELDS } from "../constants";
import { RegisterService } from "./service";
import type {
  RegistrationFieldErrors,
  RegistrationFormValues,
  RegistrationSuccess,
} from "../types";

export type RegisterActionInput = {
  values: RegistrationFormValues;
  merchCart?: CartItem[];
  currency: Currency;
};

export async function registerAction(
  _prevState: ActionResponse<RegistrationSuccess> | null,
  input: RegisterActionInput,
): Promise<ActionResponse<RegistrationSuccess>> {
  const { values, merchCart = [], currency } = input;
  // Client-side (React Hook Form) already validates this exact shape —
  // this is defense in depth, never trust that a form submission on the
  // wire actually went through the client validation.
  const fieldErrors: RegistrationFieldErrors = {};

  for (const field of REQUIRED_FIELDS) {
    if (!values[field]?.trim()) {
      fieldErrors[field] = `${FIELD_LABELS[field]} is required`;
    }
  }
  if (values.email && !EMAIL_PATTERN.test(values.email)) {
    fieldErrors.email = "Enter a valid email address";
  }
  if (values.medicalWaiverAgreed !== "true") {
    fieldErrors.medicalWaiverAgreed =
      "You must accept the medical/liability waiver to continue";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors, values };
  }

  let link: string;
  try {
    link = await RegisterService.initiateRegistrationPayment(
      values,
      merchCart,
      currency,
    );
  } catch (error) {
    console.error("[register] payment initiation failed", error);
    return {
      status: "error",
      message: "We couldn't start your payment. Please try again.",
      values,
    };
  }

  // Outside the try/catch — redirect() throws internally and must not
  // be swallowed by the error handling above.
  redirect(link);
}
