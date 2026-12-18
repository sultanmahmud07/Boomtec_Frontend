"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, X, ArrowRight } from "lucide-react";
import { MACHINERY_CATALOG } from "@/data/boomtec-data";

interface AssessmentFormProps {
  idPrefix?: string;
  defaultMachinery?: string;
  defaultReference?: string;
  onSubmitted?: () => void;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  plantCondition?: string;
}

export function AssessmentForm({
  idPrefix = "assess",
  defaultMachinery = "",
  defaultReference = "",
  onSubmitted,
}: AssessmentFormProps) {
  const uid = useId();
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [machinery, setMachinery] = useState(defaultMachinery);
  const [heatSource, setHeatSource] = useState(defaultReference);
  const [plantCondition, setPlantCondition] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const conditionRef = useRef<HTMLTextAreaElement>(null);

  function validate(values: {
    fullName: string;
    email: string;
    plantCondition: string;
  }): FormErrors {
    const next: FormErrors = {};
    if (!values.fullName.trim()) {
      next.fullName = "Please enter your contact name.";
    }
    if (!values.email.trim()) {
      next.email = "Please enter a work email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address (e.g. name@plant.com).";
    }
    if (values.plantCondition.trim().length < 10) {
      next.plantCondition =
        "Please describe your heat source, pressure, or operating target (at least 10 characters).";
    }
    return next;
  }

  function handleBlur(field: keyof FormErrors) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validate({ fullName, email, plantCondition });
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate({ fullName, email, plantCondition });
    setErrors(nextErrors);
    setTouched({ fullName: true, email: true, plantCondition: true });

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.fullName) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.plantCondition) conditionRef.current?.focus();
      return;
    }

    setSubmitted(true);
    onSubmitted?.();
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-teal-200 bg-teal-50/70 p-6 text-slate-900"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-teal-700" aria-hidden="true" />
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-slate-950">
              Assessment Brief Logged
            </h3>
            <p className="text-sm leading-relaxed text-slate-700">
              Thank you, {fullName}. Boomtec process engineers will review your
              thermal boundary conditions
              {machinery ? ` for ${machinery}` : ""} and reply to {email} with a
              preliminary route match.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setPlantCondition("");
              }}
              className="mt-2 inline-flex min-h-11 items-center rounded-lg border border-teal-700/30 bg-white px-4 text-sm font-medium text-teal-800 hover:bg-teal-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Submit another plant condition
            </button>
          </div>
        </div>
      </div>
    );
  }

  const nameId = `${idPrefix}-${uid}-name`;
  const companyId = `${idPrefix}-${uid}-company`;
  const emailId = `${idPrefix}-${uid}-email`;
  const machineryId = `${idPrefix}-${uid}-machinery`;
  const heatId = `${idPrefix}-${uid}-heat`;
  const condId = `${idPrefix}-${uid}-cond`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={nameId} className="text-sm font-medium text-slate-800">
            Full name{" "}
            <span className="text-rose-600" aria-hidden="true">
              *
            </span>
          </label>
          <input
            ref={nameRef}
            id={nameId}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
            }}
            onBlur={() => handleBlur("fullName")}
            aria-invalid={touched.fullName && Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${nameId}-err` : undefined}
            placeholder="e.g. Wei Chen"
            className="min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-[max(1rem,1em)] text-slate-900 placeholder:text-slate-400 focus-visible:border-teal-700 focus-visible:outline-2 focus-visible:outline-teal-700/30 aria-[invalid=true]:border-rose-600"
          />
          {touched.fullName && errors.fullName && (
            <p id={`${nameId}-err`} className="text-xs font-medium text-rose-600">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={companyId} className="text-sm font-medium text-slate-800">
            Plant or company
          </label>
          <input
            id={companyId}
            name="organization"
            type="text"
            autoComplete="organization"
            enterKeyHint="next"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Shandong Petrochemical"
            className="min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-[max(1rem,1em)] text-slate-900 placeholder:text-slate-400 focus-visible:border-teal-700 focus-visible:outline-2 focus-visible:outline-teal-700/30"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={emailId} className="text-sm font-medium text-slate-800">
            Work email{" "}
            <span className="text-rose-600" aria-hidden="true">
              *
            </span>
          </label>
          <input
            ref={emailRef}
            id={emailId}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            required
            enterKeyHint="next"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
            onBlur={() => handleBlur("email")}
            aria-invalid={touched.email && Boolean(errors.email)}
            aria-describedby={errors.email ? `${emailId}-err` : undefined}
            placeholder="engineering@plant.com"
            className="min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-[max(1rem,1em)] text-slate-900 placeholder:text-slate-400 focus-visible:border-teal-700 focus-visible:outline-2 focus-visible:outline-teal-700/30 aria-[invalid=true]:border-rose-600"
          />
          {touched.email && errors.email && (
            <p id={`${emailId}-err`} className="text-xs font-medium text-rose-600">
              {errors.email}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor={machineryId} className="text-sm font-medium text-slate-800">
            Target machinery series
          </label>
          <select
            id={machineryId}
            name="machinery"
            value={machinery}
            onChange={(e) => setMachinery(e.target.value)}
            className="min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-[max(1rem,1em)] text-slate-900 focus-visible:border-teal-700 focus-visible:outline-2 focus-visible:outline-teal-700/30"
          >
            <option value="">Recommend route from plant specs</option>
            {MACHINERY_CATALOG.map((unit) => (
              <option key={unit.id} value={unit.model}>
                {unit.model} — {unit.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={heatId} className="text-sm font-medium text-slate-800">
          Heat source medium, temperature &amp; pressure
        </label>
        <input
          id={heatId}
          name="heatSource"
          type="text"
          enterKeyHint="next"
          value={heatSource}
          onChange={(e) => setHeatSource(e.target.value)}
          placeholder="e.g. 165°C exhaust vapor, 0.25 MPa, 14 t/h flow"
          className="min-h-12 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-[max(1rem,1em)] text-slate-900 placeholder:text-slate-400 focus-visible:border-teal-700 focus-visible:outline-2 focus-visible:outline-teal-700/30"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={condId} className="text-sm font-medium text-slate-800">
          Process constraints &amp; operating target{" "}
          <span className="text-rose-600" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          ref={conditionRef}
          id={condId}
          name="plantCondition"
          rows={3}
          required
          value={plantCondition}
          onChange={(e) => {
            setPlantCondition(e.target.value);
            if (errors.plantCondition) {
              setErrors((p) => ({ ...p, plantCondition: undefined }));
            }
          }}
          onBlur={() => handleBlur("plantCondition")}
          aria-invalid={touched.plantCondition && Boolean(errors.plantCondition)}
          aria-describedby={
            errors.plantCondition ? `${condId}-err` : `${condId}-help`
          }
          placeholder="Share allowable ΔP, hazardous zone rating, and target steam or power output..."
          className="min-h-24 w-full rounded-lg border border-slate-300 bg-white p-3.5 text-[max(1rem,1em)] text-slate-900 placeholder:text-slate-400 focus-visible:border-teal-700 focus-visible:outline-2 focus-visible:outline-teal-700/30 aria-[invalid=true]:border-rose-600"
        />
        <p id={`${condId}-help`} className="text-xs text-slate-500">
          Used strictly for preliminary thermodynamic and machinery route matching.
        </p>
        {touched.plantCondition && errors.plantCondition && (
          <p id={`${condId}-err`} className="text-xs font-medium text-rose-600">
            {errors.plantCondition}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1e8a8a] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#166e6e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e8a8a]"
      >
        <span>Request Engineering Assessment</span>
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}

interface AssessmentDialogProps {
  open: boolean;
  onClose: () => void;
  defaultMachinery?: string;
  defaultReference?: string;
}

export function AssessmentDialog({
  open,
  onClose,
  defaultMachinery = "",
  defaultReference = "",
}: AssessmentDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      closedby="any"
      onPointerDown={(e) => {
        pressedOutsideRef.current = isOutsideDialog(e);
      }}
      onPointerUp={(e) => {
        if (pressedOutsideRef.current && isOutsideDialog(e)) {
          dialogRef.current?.close();
        }
        pressedOutsideRef.current = false;
      }}
      className="boomtec-modal m-auto w-[min(40rem,calc(100dvw-1.5rem))] max-h-[90dvh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl"
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#1e8a8a]">
            BOOMTEC ROUTE ASSESSMENT
          </p>
          <h1 id={titleId} className="mt-1 text-xl font-bold text-[#0c1e21]">
            Match Machinery to Plant Conditions
          </h1>
        </div>
        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          aria-label="Close assessment dialog"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-teal-700"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="p-6">
        <AssessmentForm
          key={`${defaultMachinery}-${defaultReference}`}
          idPrefix="modal-assess"
          defaultMachinery={defaultMachinery}
          defaultReference={defaultReference}
        />
      </div>
    </dialog>
  );
}
