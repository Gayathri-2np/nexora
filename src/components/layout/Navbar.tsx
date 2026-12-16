"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS } from "@/data/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-7xl">
        <div className="flex h-[74px] items-center justify-between gap-3 rounded-3xl border border-[#DCE2EE] bg-white/90 px-4 sm:px-6 backdrop-blur-md shadow-[0_10px_30px_-12px_rgba(31,45,86,0.2)]">
          {/* LEFT: NEXORA Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
            aria-label="NEXORA Home"
          >
            <div className="relative h-10 w-10 overflow-hidden rounded-xl bg-[#0A0F1E] border border-[#DCE2EE] p-0.5 shadow-sm transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/logo/nexora-logo.jpg"
                alt="NEXORA Logo"
                width={40}
                height={40}
                preload
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-base sm:text-lg font-extrabold tracking-[0.14em] text-[#11182C] group-hover:text-[#1F6FEB] transition-colors">
                NEXORA
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#5F6676]">
                Software &amp; AI
              </span>
            </div>
          </Link>

          {/* CENTER: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "relative px-2.5 xl:px-3.5 py-2 text-[13.5px] xl:text-[14.5px] font-medium rounded-full transition-colors duration-200 whitespace-nowrap",
                    active
                      ? "text-[#1F6FEB] bg-[#EFF3FA] font-semibold"
                      : "text-[#2A3348] hover:text-[#1F6FEB] hover:bg-[#EFF3FA]/60"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT: CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "gradient", size: "sm" }),
                "hidden sm:inline-flex h-10 px-5 text-[13.5px]"
              )}
            >
              <span>Get a Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              suppressHydrationWarning
              onClick={() =>
                setOpenForPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden inline-flex items-center justify-center rounded-full border border-[#DCE2EE] bg-white p-2.5 text-[#11182C] hover:border-[#1F6FEB] hover:text-[#1F6FEB] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="lg:hidden mt-2 overflow-hidden rounded-3xl border border-[#DCE2EE] bg-white/95 backdrop-blur-md shadow-[0_18px_40px_-16px_rgba(17,24,44,0.22)]"
            >
              <div className="px-4 py-4 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpenForPath(null)}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "bg-[#EFF3FA] text-[#1F6FEB] font-semibold"
                          : "text-[#2A3348] hover:bg-[#EFF3FA]/70 hover:text-[#1F6FEB]"
                      )}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-[#1F6FEB]" />
                      )}
                    </Link>
                  );
                })}
                <div className="pt-3 mt-2 border-t border-[#DCE2EE]">
                  <Link
                    href="/contact"
                    onClick={() => setOpenForPath(null)}
                    className={cn(
                      buttonVariants({ variant: "gradient", size: "default" }),
                      "w-full justify-center"
                    )}
                  >
                    <span>Get a Quote</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
