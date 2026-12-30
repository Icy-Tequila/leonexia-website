"use client";

import { useState } from "react";
import { buttonClass } from "@/components/Button";
import { Field } from "@/components/Field";
import { NotSent } from "@/components/NotSent";
import { checkEmail, checkMessage, checkName, checkPhone } from "@/lib/checks";

const empty = { name: "", email: "", phone: "", message: "" };

// The form does NOT send anything yet. It checks the fields, then says so plainly and keeps what was typed.
export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<typeof empty>>({});
  const [notSent, setNotSent] = useState(false);

  const set = (name: keyof typeof empty) => (value: string) => {
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setNotSent(false);
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = {
      name: checkName(values.name),
      email: checkEmail(values.email),
      phone: checkPhone(values.phone, false),
      message: checkMessage(values.message),
    };
    setErrors(found);
    const firstWrong = Object.entries(found).find(([, message]) => message)?.[0];
    setNotSent(!firstWrong);
    if (firstWrong) (e.currentTarget.elements.namedItem(firstWrong) as HTMLElement).focus();
  };

  const field = (name: keyof typeof empty) => ({ name, idPrefix: "contact", value: values[name], error: errors[name], onChange: set(name) });

  return (
    <form noValidate onSubmit={submit} className="glass rounded-[28px] px-[22px] py-[30px] lg:p-9">
      <h2 className="font-display text-[26px] tracking-[-0.02em]">Send us a message</h2>
      <p className="mt-2 text-[13px] text-muted">Online sending isn&apos;t ready yet. To reach us today, email or call us.</p>
      <div className="mt-6 space-y-[18px] lg:space-y-4">
        <Field {...field("name")} label="Name" autoComplete="name" placeholder="Enter your full name" />
        <Field {...field("email")} label="Email address" type="email" autoComplete="email" placeholder="Enter your email address" />
        <Field {...field("phone")} label="Mobile / WhatsApp (optional)" type="tel" autoComplete="tel-national" placeholder="Enter your mobile number" phone />
        <Field {...field("message")} label="What can we help you with?" placeholder="Tell us a little about your inquiry..." textarea />
      </div>
      <button type="submit" className={`${buttonClass("primary")} mt-6 w-full`}>Send message <span aria-hidden="true">➤</span></button>
      <div role="status">{notSent && <div className="mt-4"><NotSent what="message" /></div>}</div>
    </form>
  );
}
