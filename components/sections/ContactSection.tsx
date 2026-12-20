"use client";

import React, { useEffect, useState } from "react";
import Heading from "../ui/Heading";
import { Phone, Envelope, Check, X } from "phosphor-react";
import aboutData from "@/config/user-data/about";
import Input from "../inputs/Input";
import Textarea from "../inputs/Textarea";
import Button from "../ui/Button";
import { Reveal, Stagger, StaggerItem } from "../motion/Reveal";

const ContactSection: React.FC = () => {
  const { contact } = aboutData;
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

  const contactItems = [
    {
      key: "phone",
      label: "Book a Call",
      value: contact.phone,
      icon: Phone,
      show: !!contact.phone,
    },
    {
      key: "email",
      label: "Email",
      value: contact.email,
      icon: Envelope,
      show: true,
    },
  ];

  const formFields = [
    {
      name: "name",
      type: "text",
      placeholder: "Your Name",
      required: false,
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
    <section id="contact">
      <div className="max-w-5xl mx-auto px-6 py-8 md:py-14">
        <div className="text-center mb-8 md:mb-12">
          <Reveal delay={0.12}>
            <Heading as="h2" normalText="Get In" highlightText="Touch" />
          </Reveal>
        </div>

        <div className="grid gap-8 md:gap-12 md:grid-cols-2 items-start">
          {/* LEFT */}
          <div className="space-y-6 text-left">
            <Reveal>
              <p className="text-base md:text-lg leading-relaxed text-black-light">
                Have a question or want to work together? Send me a message and
                I&apos;ll get back to you.
              </p>
            </Reveal>

            <Stagger className="space-y-6" amount={0.2}>
              {contactItems
                .filter((item) => item.show)
                .map(({ key, label, value, icon: Icon }) => (
                  <StaggerItem key={key} className="flex items-start gap-4">
                    <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary-light text-primary">
                      <Icon size={18} weight="regular" />
                    </div>

                    <div>
                      <p className="font-semibold">{label}</p>
                      <p className="text-sm text-black-light break-all">
                        {value}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
            </Stagger>
          </div>

          {/* RIGHT FORM */}
          <Reveal delay={0.08}>
            <div className="bg-primary-light p-4 rounded-2xl">
              <h3 className="text-lg font-semibold mb-6">
                Let&apos;s work together
              </h3>

              <form className="space-y-2" onSubmit={handleSubmit}>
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
                  rows={4}
                  placeholder="Your Message"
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
};

export default ContactSection;
