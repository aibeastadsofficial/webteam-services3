"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageSquareQuote } from "lucide-react";
import type { TestimonialItem } from "@/types/agency";

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: TestimonialItem[];
}) {
  return (
    <section
      data-nav-theme="light"
      className="relative overflow-hidden bg-lavender-silk py-20 sm:py-28 text-[#17171C]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 space-y-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <span className="inline-block rounded-full glass-light px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5145CD]">
              Client Perspectives
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-light tracking-[-0.03em]">
              Verified Client Stories.
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#5145CD] hover:underline"
          >
            <span>Start a Collaboration</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {testimonials.length > 0 ? (
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar">
            {testimonials.map((t, idx) => (
              <motion.article
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="snap-start shrink-0 w-[85vw] sm:w-[400px] rounded-3xl glass-light p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#5145CD]/10 px-3 py-1 text-[11px] font-semibold text-[#5145CD]">
                      {t.projectCategory || "Digital Solution"}
                    </span>
                    <MessageSquareQuote className="h-5 w-5 text-[#5145CD]/50" />
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-[#17171C]/85">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3.5 border-t border-[#17171C]/10 pt-4">
                  <img
                    src={t.imageUrl}
                    alt={t.clientName}
                    className="h-11 w-11 rounded-full object-cover border border-white"
                  />
                  <div>
                    <div className="text-sm font-semibold text-[#17171C]">
                      {t.clientName}
                    </div>
                    <div className="text-xs text-[#17171C]/65">
                      {t.role ? `${t.role} · ` : ""}
                      {t.company}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] glass-light p-8 sm:p-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#5145CD]">
                <MessageSquareQuote className="h-4 w-4" />
                <span>Verified Testimonials Only</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-light text-[#17171C]">
                Authentic client feedback appears here as projects launch.
              </h3>
              <p className="text-sm text-[#17171C]/75 leading-relaxed">
                WEBTEAMSERVICES never publishes fabricated names, ratings, or
                placeholder reviews. Verified client stories can be added
                directly from our Admin CMS as engagements complete.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#17171C] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#5145CD]"
            >
              <span>Partner With Us</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
