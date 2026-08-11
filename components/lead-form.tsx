"use client";

import { FormEvent, useId, useState } from "react";
import { courseContent, LeadFormStatus, LeadFormValues } from "./course-content";

type FieldName = keyof LeadFormValues;
type FieldErrors = Partial<Record<FieldName, string>>;

const initialValues: LeadFormValues = {
  name: "",
  phone: "",
  email: "",
};

export function LeadForm() {
  const formId = useId();
  const [values, setValues] = useState<LeadFormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<LeadFormStatus>("idle");

  function updateField(field: FieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status !== "idle") {
      setStatus("idle");
    }
  }

  function validate(nextValues: LeadFormValues): FieldErrors {
    const nextErrors: FieldErrors = {};
    const normalizedName = nextValues.name.trim();
    const normalizedPhone = nextValues.phone.trim();
    const normalizedEmail = nextValues.email.trim();

    if (!normalizedName) {
      nextErrors.name = "Please enter your name.";
    }
    if (!normalizedPhone || !/^[+\d][\d\s().-]{7,}$/.test(normalizedPhone)) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!normalizedEmail || !/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus("error");
      return;
    }

    setErrors({});
    setStatus("submitting");

    window.setTimeout(() => {
      setStatus("sent");
    }, 500);
  }

  const statusMessage =
    status === "sent"
      ? "Thanks — your request has been sent."
      : status === "error"
        ? "Please check the highlighted fields."
        : "";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Request course information"
      className="min-h-[354px] w-full max-w-[282px] justify-self-start rounded-(--radius-form) bg-white px-[22px] py-[25px] text-black shadow-(--shadow-lead) lg:mt-[13px] lg:justify-self-end"
    >
      <div className="grid gap-[11px]">
        {courseContent.form.fields.map((field) => {
          const fieldId = `${formId}-${field.name}`;
          const errorId = `${fieldId}-error`;
          const error = errors[field.name];

          return (
            <div key={field.name} className="grid gap-[18px]">
              <label htmlFor={fieldId} className="font-display text-[12.92px] font-semibold leading-[15.1px] text-black">
                {field.label}
              </label>
              <input
                id={fieldId}
                name={field.name}
                type={field.type}
                value={values[field.name]}
                onChange={(event) => updateField(field.name, event.target.value)}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? errorId : undefined}
                autoComplete={field.name === "name" ? "name" : field.name}
                className="field-input h-[37px] w-full rounded-(--radius-field) border border-transparent bg-(--color-field-gray) px-2 text-sm text-black outline-none transition focus:border-(--color-hero-cyan) focus:ring-2 focus:ring-(--color-hero-cyan)/30"
                required
              />
              {error ? (
                <p id={errorId} className="-mt-2 text-[10px] leading-3 text-red-600">
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="hero-cta mx-auto mt-[34px] flex h-[30px] w-[121px] items-center justify-center rounded-[5px] bg-(--color-hero-cyan) font-display text-[17.77px] font-semibold leading-[20.77px] text-white shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-hero-navy) disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting" ? "Sending" : "Sent"}
      </button>
      <p aria-live="polite" className="sr-only">
        {statusMessage}
      </p>
    </form>
  );
}
