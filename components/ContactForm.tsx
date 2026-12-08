"use client";

import { useState, type FormEvent } from "react";
import { validateContact, type ContactData, type ContactErrors } from "@/lib/validate";

const EMPTY: ContactData = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [data, setData] = useState<ContactData>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);

  function update(field: keyof ContactData, value: string) {
    setData((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const found = validateContact(data);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSent(true);
      setData(EMPTY);
    }
  }

  if (sent) {
    return (
      <p role="status" className="rounded-xl bg-green-50 p-6 text-green-800">
        Thanks! We&apos;ll get back to you soon.
      </p>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-stone-300 bg-white px-4 py-3 outline-none focus:border-amber-700";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {(["name", "email"] as const).map((field) => (
        <div key={field}>
          <label htmlFor={field} className="mb-1 block text-sm font-medium capitalize">
            {field}
          </label>
          <input
            id={field}
            type={field === "email" ? "email" : "text"}
            value={data[field]}
            onChange={(e) => update(field, e.target.value)}
            aria-invalid={Boolean(errors[field])}
            className={inputClass}
          />
          {errors[field] && <p className="mt-1 text-sm text-red-600">{errors[field]}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          value={data.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          className={inputClass}
        />
        {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-amber-800 px-6 py-3 font-semibold text-white hover:bg-amber-900"
      >
        Send message
      </button>
    </form>
  );
}
