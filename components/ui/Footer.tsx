"use client";
import React, { useState } from "react";
import aboutData, { newsletterUrl } from "@/config/user-data/about";
import { cn } from "@/helpers/merge-helper";

interface FooterProps {
  portfolioForJob?: boolean;
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className }) => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subscribeUrl = `${newsletterUrl}/subscribe?email=${encodeURIComponent(email.trim())}`;
    window.open(subscribeUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <footer
      className={cn(`w-full bg-primary-light pb-16 md:pb-0 ${className}`)}
    >
      <div className="page-container">
        <div className="py-10 md:py-14">
          {/* Both columns share the same three rows (title / text / controls)
              via subgrid, so everything lines up across the two sides. */}
          <div className="grid gap-12 md:grid-cols-2 md:grid-rows-[auto_auto_auto] md:gap-x-16 md:gap-y-0">
            {/* Left: name, copyright, social icons */}
            <div className="flex flex-col gap-4 md:row-span-3 md:grid md:grid-rows-subgrid md:gap-0">
              <p className="text-2xl font-bold leading-tight text-foreground md:text-3xl">
                {aboutData.name}
              </p>

              <p className="text-base leading-relaxed text-black-light md:pt-3">
                © {aboutData.name} {currentYear}. All rights reserved.
              </p>

              <div className="flex flex-wrap items-center gap-3 md:pt-6">
                {aboutData.socialLinks.map((social) =>
                  social.url ? (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platform}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-light text-xl text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-white"
                    >
                      <i className={social.icon} />
                    </a>
                  ) : null,
                )}
              </div>
            </div>

            {/* Right: newsletter */}
            <div className="flex flex-col gap-4 md:row-span-3 md:grid md:grid-rows-subgrid md:gap-0">
              <h3 className="text-2xl font-bold leading-tight text-foreground md:text-3xl">
                Subscribe to my newsletter
              </h3>

              <p className="text-base leading-relaxed text-black-light md:pt-3">
                Get new articles and updates straight to your inbox.
              </p>

              <div className="md:pt-6">
                <form
                  onSubmit={handleSubscribe}
                  className="flex w-full flex-col gap-3 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email address"
                    className="h-12 min-w-0 flex-1 rounded-full border border-black-light/30 bg-transparent px-5 text-base text-foreground outline-none transition-colors placeholder:text-black-light focus:border-primary"
                  />
                  <button
                    type="submit"
                    className="h-12 shrink-0 rounded-full bg-primary px-6 text-base font-semibold text-white transition-colors duration-300 hover:bg-primary-dark"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
