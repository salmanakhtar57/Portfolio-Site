"use client";

import aboutData from "@/config/user-data/about";
import Button from "./ui/Button";
import { useState, useEffect, RefObject } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "phosphor-react";
import ContactModal from "./modals/ContactModal";

export type NavbarProps = {
  sectionRefs?: Record<string, RefObject<HTMLElement | null>>;
  portfolioForJob?: boolean;
  showNavLinks?: boolean;
  navBgOpacity?: string;
  fixed?: boolean;
  backToProjects?: boolean;
};

export default function Navbar({
  sectionRefs,
  portfolioForJob = true,
  showNavLinks = true,
  fixed = true,
  navBgOpacity = "bg-background/30 shadow-sm backdrop-blur-sm border-b border-gray-100",
  backToProjects,
}: NavbarProps) {
  const navItems = [
    "Home",
    "About",
    "Work",
    "Projects",
    ...(portfolioForJob ? [] : ["Services"]),
  ];
  const [activeNav, setActiveNav] = useState("Home"); // Track active link
  const [isContactOpen, setIsContactOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Scroll to section smoothly
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    const yOffset = -80; // adjust for navbar height
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
  };

  // Update active nav on scroll
  useEffect(() => {
    if (!sectionRefs) return;
    const handleScroll = () => {
      let current = "Home";

      for (const [name, ref] of Object.entries(sectionRefs || {})) {
        const el = ref.current;
        if (!el) continue;

        const top = el.getBoundingClientRect().top;
        const offset = 100; // tweak for navbar height
        if (top - offset <= 0) {
          current = name;
        }
      }

      setActiveNav(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sectionRefs]);

  const goHome = () => {
    if (pathname === "/") {
      scrollTo("home");
      setActiveNav("Home");
      return;
    }

    router.push("/");
    setTimeout(() => {
      document.getElementById("home")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const goToProjects = () => {
    router.push("/");
    setTimeout(() => {
      document.getElementById("projects")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setActiveNav("Projects");
    }, 1000);
  };

  return (
    <>
      <header
        className={`${fixed && "fixed top-0 z-50"} w-full  ${navBgOpacity}`}
      >
        <div className="container mx-auto  px-4 py-3 flex justify-between items-center max-w-7xl">
          {/* Home */}
          <button
            onClick={goHome}
            className="px-4 py-2 font-medium text-sm md:text-base text-foreground transition-colors duration-300 hover:text-primary"
          >
            Home
          </button>

          <div className="flex items-center gap-6 md:gap-4">
            {/* Navigation */}
            <nav className="hidden md:flex space-x-4">
              {showNavLinks &&
                navItems
                  .filter((item) => item !== "Home")
                  .map((item) => (
                    <button
                      key={item}
                      onClick={() => scrollTo(item.toLowerCase())}
                      className={`px-4 py-2 font-medium text-sm md:text-base transition-colors duration-300 hover:text-primary ${
                        activeNav === item ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
            </nav>
            <div className="flex items-center gap-2 md:gap-4">
              {backToProjects && (
                <Button onClick={goToProjects} variant="secondary">
                  <ArrowLeft size={18} weight="bold" />
                  Back{" "}
                  <span className="hidden md:inline-block">to Projects</span>
                </Button>
              )}
              <button
                onClick={() => setIsContactOpen(true)}
                className="px-2 py-2 font-medium text-sm md:text-base text-foreground transition-colors duration-300 hover:text-primary md:px-4"
              >
                Contact
              </button>
              {aboutData.hero.primaryCtaLink && (
                <a
                  href={aboutData.hero.primaryCtaLink}
                  download
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-primary px-4 py-1.5 text-sm font-semibold text-primary transition-colors duration-300 hover:bg-primary hover:text-white md:text-base"
                >
                  Resume
                </a>
              )}
            </div>
          </div>
        </div>
      </header>
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  );
}
