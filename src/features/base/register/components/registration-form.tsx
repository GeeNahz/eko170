"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  useForm,
  useWatch,
  type FieldError,
  type UseFormRegister,
} from "react-hook-form";
import { toast } from "sonner";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EarlyBirdBanner } from "../../components/early-bird-banner";
import type { CartItem, ShopProduct } from "../../shop/types";
import {
  DISTANCE_OPTIONS,
  DISTANCE_PRICES,
  EMAIL_PATTERN,
  FIELD_LABELS,
  GENDER_OPTIONS,
  ID_TYPE_OPTIONS,
  resolveDistancePrice,
  SPEED_OPTIONS,
} from "../constants";
import { registerAction } from "../server/actions";
import type { RegistrationFormValues } from "../types";
import { MedicalWaiverDialog } from "./medical-waiver-dialog";
import { MerchUpsellSection } from "./merch-upsell-section";
import { convertAmount, formatMoney } from "../../lib/currency";
import { useCurrency } from "../../lib/client/use-currency";
import { CurrencyToggle } from "../../lib/components/currency-toggle";

const inputClassName =
  "h-auto rounded-[10px] border-brand-cream-border px-4 py-3.5 font-sans text-[15px] text-brand-teal focus-visible:border-brand-green focus-visible:ring-brand-green/12";

function FieldLabel({ children }: { children: string }) {
  return (
    <Label className="font-mono text-[11px] tracking-wide text-gray-500 uppercase">
      {children}
    </Label>
  );
}

function FieldError({ error }: { error?: FieldError }) {
  if (!error) return null;
  return (
    <span className="font-sans text-xs text-red-600">{error.message}</span>
  );
}

function TextField({
  name,
  label,
  type = "text",
  placeholder,
  required,
  pattern,
  register,
  error,
}: {
  name: keyof RegistrationFormValues;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  pattern?: { value: RegExp; message: string };
  register: UseFormRegister<RegistrationFormValues>;
  error?: FieldError;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <FieldLabel>{label}</FieldLabel>
      <Input
        type={type}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={inputClassName}
        {...register(name, {
          required: required ? `${label} is required` : false,
          pattern,
        })}
      />
      <FieldError error={error} />
    </div>
  );
}

function SelectField({
  name,
  label,
  options,
  placeholder,
  required,
  register,
  error,
}: {
  name: keyof RegistrationFormValues;
  label: string;
  options: string[];
  placeholder: string;
  required?: boolean;
  register: UseFormRegister<RegistrationFormValues>;
  error?: FieldError;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <FieldLabel>{label}</FieldLabel>
      <select
        aria-invalid={!!error}
        defaultValue=""
        className={`${inputClassName} appearance-none border bg-white outline-none aria-invalid:border-red-600`}
        {...register(
          name,
          required ? { required: `${label} is required` } : undefined,
        )}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <FieldError error={error} />
    </div>
  );
}

function FormSection({
  title,
  optional,
  children,
}: {
  title: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-5 border-b border-brand-cream-border pb-2.5 font-mono text-xs tracking-[2px] text-brand-green uppercase">
        {title}
        {optional && <span className="ml-2 text-gray-400">(Optional)</span>}
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>
    </div>
  );
}

export function RegistrationForm({
  merchUpsellEnabled = false,
  merchProducts = [],
  merchStock = null,
}: {
  merchUpsellEnabled?: boolean;
  merchProducts?: ShopProduct[];
  merchStock?: Record<string, number> | null;
}) {
  const [state, formAction, isPending] = useActionState(registerAction, null);
  const { currency, rate } = useCurrency();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegistrationFormValues>({
    defaultValues: state?.status === "error" ? state.values : undefined,
  });

  // useWatch (not form.watch()) — it returns the field's value
  // directly via a stable subscription rather than through watch()'s
  // unstable function reference, which is what the React Compiler
  // can't safely memoize (see react-hooks/incompatible-library).
  const selectedDistance = useWatch({ control, name: "distance" });
  const fee = resolveDistancePrice(selectedDistance);
  const earlyBird = DISTANCE_PRICES[selectedDistance]?.earlyBird;
  const earlyBirdActive = earlyBird && new Date() < new Date(earlyBird.endsAt);

  // Pricing is flat across both distances, so the fee can be shown
  // up front, before a distance is even picked — reads off either
  // distance's config, same posture as EarlyBirdBanner.
  const flatFee = resolveDistancePrice(DISTANCE_OPTIONS[0]) ?? 0;

  // The merch upsell's Add to Cart / Buy Now only activate once the
  // rider has entered their email in the form above — same posture as
  // /shop's ?email= gate, just sourced from this form's own field
  // instead of a query param.
  const emailValue = useWatch({ control, name: "email" });
  const hasEmailAccess = Boolean(emailValue?.trim());

  const [waiverOpen, setWaiverOpen] = useState(false);
  const [waiverAgreed, setWaiverAgreed] = useState(false);

  const [merchCart, setMerchCart] = useState<CartItem[]>([]);
  const merchTotal = merchCart.reduce(
    (sum, item) => sum + item.priceValue * item.quantity,
    0,
  );
  const grandTotal = (fee ?? 0) + merchTotal;

  useEffect(() => {
    if (state?.status === "error" && state.message) {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <div className="mx-auto w-full max-w-230 px-0 pb-24 sm:px-10">
      <form
        onSubmit={handleSubmit((values) =>
          startTransition(() =>
            formAction({
              values: {
                ...values,
                medicalWaiverAgreed: waiverAgreed ? "true" : "false",
              },
              merchCart,
              currency,
            }),
          ),
        )}
        noValidate
        className="flex flex-col gap-6 bg-brand-cream px-5 pt-8 pb-11 sm:rounded-[20px] sm:border sm:border-brand-cream-border sm:bg-white sm:p-10"
      >
        <EarlyBirdBanner />

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-brand-cream-border bg-white px-5 py-4">
          <span className="font-mono text-[11px] tracking-wide text-gray-500 uppercase">
            Registration Fee
          </span>
          <div className="flex items-center gap-3">
            <span className="font-sans text-base font-bold text-brand-teal">
              {formatMoney(convertAmount(flatFee, currency, rate), currency)}
            </span>
            <CurrencyToggle />
          </div>
        </div>

        <FormSection title="Personal Information">
          <TextField
            name="firstName"
            label={FIELD_LABELS.firstName}
            placeholder="First name"
            required
            register={register}
            error={errors.firstName}
          />
          <TextField
            name="lastName"
            label={FIELD_LABELS.lastName}
            placeholder="Last name"
            required
            register={register}
            error={errors.lastName}
          />
          <TextField
            name="phone"
            label={FIELD_LABELS.phone}
            placeholder="+234…"
            required
            register={register}
            error={errors.phone}
          />
          <TextField
            name="email"
            label={FIELD_LABELS.email}
            placeholder="you@email.com"
            required
            pattern={{
              value: EMAIL_PATTERN,
              message: "Enter a valid email address",
            }}
            register={register}
            error={errors.email}
          />
          <SelectField
            name="gender"
            label={FIELD_LABELS.gender}
            options={GENDER_OPTIONS}
            placeholder="Choose Gender"
            required
            register={register}
            error={errors.gender}
          />
          <TextField
            name="dob"
            label={FIELD_LABELS.dob}
            placeholder="DD / MM / YYYY"
            required
            register={register}
            error={errors.dob}
          />
          <TextField
            name="country"
            label={FIELD_LABELS.country}
            placeholder="Country"
            required
            register={register}
            error={errors.country}
          />
          <SelectField
            name="distance"
            label={FIELD_LABELS.distance}
            options={DISTANCE_OPTIONS}
            placeholder="Choose Preferred Distance"
            required
            register={register}
            error={errors.distance}
          />
          <SelectField
            name="idType"
            label={FIELD_LABELS.idType}
            options={ID_TYPE_OPTIONS}
            placeholder="Choose One"
            required
            register={register}
            error={errors.idType}
          />
          <TextField
            name="idNumber"
            label={FIELD_LABELS.idNumber}
            placeholder="ID number"
            required
            register={register}
            error={errors.idNumber}
          />
          <p className="font-sans text-xs text-gray-400 sm:col-span-2">
            Your ID is used only for race-day identity verification and
            emergency identification — it won&apos;t be shared beyond the
            organising team.
          </p>
        </FormSection>

        <FormSection title="Emergency Contact">
          <TextField
            name="emergencyName"
            label={FIELD_LABELS.emergencyName}
            placeholder="Contact name"
            required
            register={register}
            error={errors.emergencyName}
          />
          <TextField
            name="emergencyPhone"
            label={FIELD_LABELS.emergencyPhone}
            placeholder="Contact phone"
            required
            register={register}
            error={errors.emergencyPhone}
          />
        </FormSection>

        <FormSection title="Cycling Details" optional>
          <SelectField
            name="speed"
            label="Expected Average Speed (kph)"
            options={SPEED_OPTIONS}
            placeholder="Choose Speed"
            register={register}
            error={errors.speed}
          />
          <TextField
            name="license"
            label={FIELD_LABELS.license}
            placeholder="Optional"
            register={register}
          />
          <TextField
            name="club"
            label={FIELD_LABELS.club}
            placeholder="Optional"
            register={register}
          />
          <TextField
            name="insProvider"
            label={FIELD_LABELS.insProvider}
            placeholder="Optional"
            register={register}
          />
          <TextField
            name="insNumber"
            label={FIELD_LABELS.insNumber}
            placeholder="Optional"
            register={register}
          />
        </FormSection>

        <div className="flex flex-col items-center gap-3.5 pt-2">
          <div className="flex w-full max-w-105 flex-col gap-2 rounded-[14px] border border-brand-cream-border bg-brand-cream px-5 py-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-wide text-gray-500 uppercase">
                Registration Fee
              </span>
              <span className="font-sans text-base font-bold text-brand-teal">
                {fee
                  ? formatMoney(convertAmount(fee, currency, rate), currency)
                  : "Choose a distance"}
              </span>
            </div>
            {merchTotal > 0 && (
              <div className="flex items-center justify-between border-t border-brand-cream-border pt-2">
                <span className="font-mono text-[11px] tracking-wide text-gray-500 uppercase">
                  Merch
                </span>
                <span className="font-sans text-base font-bold text-brand-teal">
                  {formatMoney(convertAmount(merchTotal, currency, rate), currency)}
                </span>
              </div>
            )}
            {/* Shown once a distance is picked — not just once merch
                is added — so riders always see the exact amount
                they're about to pay, even when it's just the
                registration fee. The "Choose a distance" placeholder
                above already covers the no-fee case, so this row
                doesn't repeat it. */}
            {Boolean(fee) && (
              <div className="flex items-center justify-between border-t border-brand-cream-border pt-2">
                <span className="font-mono text-[11px] tracking-wide text-gray-500 uppercase">
                  Total
                </span>
                <span className="font-sans text-lg font-bold text-brand-teal">
                  {formatMoney(convertAmount(grandTotal, currency, rate), currency)}
                </span>
              </div>
            )}
          </div>
          {earlyBirdActive && (
            <p className="max-w-105 text-center font-sans text-xs font-semibold text-brand-green">
              Early-bird price — ends{" "}
              {/* `endsAt` is the cutoff moment (midnight starting the
                  next day), so the last eligible day is one day
                  earlier — show that, not the cutoff itself. */}
              {new Date(
                new Date(earlyBird.endsAt).getTime() - 86400000,
              ).toLocaleDateString("en-NG", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          )}
          <p className="max-w-105 text-center font-sans text-xs text-gray-400">
            You&apos;ll be taken to a secure checkout to pay this amount — your
            registration is only confirmed once payment goes through.
          </p>

          {waiverAgreed ? (
            <div className="flex items-center gap-2 font-sans text-sm font-semibold text-brand-green">
              <Check className="size-4" />
              Medical/liability waiver accepted
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setWaiverOpen(true)}
              className="font-sans text-sm font-semibold text-brand-green underline underline-offset-2"
            >
              Review &amp; accept the medical/liability waiver to continue
            </button>
          )}

          {merchUpsellEnabled && (
            <div className="w-full">
              <MerchUpsellSection
                products={merchProducts}
                cart={merchCart}
                onAddToCart={(item) => setMerchCart((prev) => [...prev, item])}
                onRemoveFromCart={(index) =>
                  setMerchCart((prev) => prev.filter((_, i) => i !== index))
                }
                hasEmailAccess={hasEmailAccess}
                stock={merchStock}
              />
            </div>
          )}

          <Button
            type="submit"
            disabled={isPending || !waiverAgreed}
            className="h-14 rounded-full bg-brand-green px-11 font-sans text-base font-semibold text-white hover:bg-brand-green/90 disabled:opacity-70"
          >
            {isPending ? "Redirecting to payment…" : "Continue to Payment"}
            {!isPending && <ArrowRight className="size-4" />}
          </Button>

          <MedicalWaiverDialog
            open={waiverOpen}
            onOpenChange={setWaiverOpen}
            onAgree={() => setWaiverAgreed(true)}
          />

          <div className="flex w-full max-w-105 items-center gap-3">
            <span className="h-px flex-1 bg-brand-cream-border" />
            <span className="font-mono text-[10px] tracking-[2px] text-gray-400 uppercase">
              Not Riding?
            </span>
            <span className="h-px flex-1 bg-brand-cream-border" />
          </div>
          <Link
            href="/volunteer"
            className="flex h-14 w-full max-w-105 items-center justify-between rounded-full border-[1.5px] border-brand-green px-5.5 font-sans text-base font-bold text-brand-green"
          >
            Volunteer Instead
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/partners/apply"
            className="flex h-14 w-full max-w-105 items-center justify-between rounded-full border-[1.5px] border-brand-teal px-5.5 font-sans text-base font-bold text-brand-teal"
          >
            Become a Partner
            <ArrowRight className="size-4" />
          </Link>

          <p className="font-sans text-sm text-gray-400">
            Have questions? Email us at{" "}
            <a href="mailto:info@eko170.com" className="text-brand-green">
              info@eko170.com
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}
