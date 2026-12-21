"use client";

import React, { forwardRef, Ref, useEffect, useState } from "react";
import Heading from "../ui/Heading";
import { Check, X } from "phosphor-react";
import Input from "../inputs/Input";
import Textarea from "../inputs/Textarea";
import Button from "../ui/Button";
import { Reveal } from "../motion/Reveal";

const ContactSection = forwardRef<HTMLElement, object>(function ContactSection(
  props,
  ref: Ref<HTMLElement>,
) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const formFields = [
    {
      name: "name",
      type: "text",
      placeholder: "Your Name",
      required: true,
    },
    {
      name: "email",
      type: "email",
      placeholder: "Your Email",
      required: true,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setToast({ message: "Message sent!", type: "success" });
      setForm({ name: "", email: "", message: "" });
    } else {
      setToast({ message: "Something went wrong", type: "error" });
    }
    setLoading(false);
  };

  return (
    <section id="contact" ref={ref}>
      <div className="page-container py-8 md:py-14">
        <div className="grid gap-8 md:gap-12 md:grid-cols-2 items-center">
          {/* LEFT */}
          <div className="text-left">
            <Reveal delay={0.12}>
              <Heading
                as="h2"
                center={false}
                normalText="Want to"
                highlightText="work with me?"
              />
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-4 text-base md:text-lg leading-relaxed text-black-light">
                Have an opportunity or an idea in mind? Tell me about it and
                let&apos;s build something great together.
              </p>
            </Reveal>
          </div>

          {/* RIGHT */}
          <Reveal delay={0.08}>
            <div className="rounded-2xl bg-primary-light p-5 md:p-6">
              <h3 className="mb-5 text-xl font-semibold text-foreground">
                Send me a message
              </h3>

              <form className="space-y-3" onSubmit={handleSubmit}>
                {formFields.map((field) => (
                  <Input
                    key={field.name}
                    name={field.name}
                    type={field.type}
                    value={form[field.name as keyof typeof form]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    required={field.required}
                  />
                ))}

                <Textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Your Message"
                  required
                />

                <Button className="w-full" type="submit" disabled={loading}>
                  {loading ? "Sending" : "Send Message"}
                </Button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
      {toast && (
        <div
          className={`fixed bottom-6 border right-6 px-4 py-3 rounded-lg shadow-lg text-sm font-medium transition-all duration-300
      ${
        toast.type === "success"
          ? "bg-green-500/80 border-green-500 text-white"
          : "bg-red-500/80 border-red-500 text-white"
      }
    `}
        >
          <span className="flex items-center justify-start gap-2">
            {toast.type === "success" ? <Check size={24} /> : <X />}{" "}
            {toast.message}
          </span>
        </div>
      )}
    </section>
  );
});

export default ContactSection;
