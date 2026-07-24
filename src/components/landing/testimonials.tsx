"use client";

import { useState, useEffect, useCallback } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    quote:
      "The AI mock interviews helped me prepare for behavioral questions I never would have practiced on my own. I landed my dream role at a top tech company.",
    author: "Alex Kim",
    role: "Software Engineer",
    company: "Candidate",
    initials: "AK",
    type: "candidate" as const,
  },
  {
    quote:
      "Atlas transformed our hiring pipeline. We reduced time-to-hire by 40% while improving candidate quality across the board.",
    author: "Sarah Chen",
    role: "VP of Engineering",
    company: "TechCorp",
    initials: "SC",
    type: "company" as const,
  },
  {
    quote:
      "The coding practice challenges were exactly like what I faced in real interviews. The AI feedback helped me improve my problem-solving approach.",
    author: "Priya Sharma",
    role: "Full Stack Developer",
    company: "Candidate",
    initials: "PS",
    type: "candidate" as const,
  },
  {
    quote:
      "Finally, a platform that lets us make data-driven hiring decisions. The analytics dashboard gives us visibility we never had before.",
    author: "Emily Park",
    role: "CTO",
    company: "DevStudio",
    initials: "EP",
    type: "company" as const,
  },
  {
    quote:
      "The resume analyzer showed me exactly where my resume was falling short. After optimizing it, I started getting 3x more interview callbacks.",
    author: "Marcus Johnson",
    role: "Backend Developer",
    company: "Candidate",
    initials: "MJ",
    type: "candidate" as const,
  },
  {
    quote:
      "Our interview completion rate jumped to 94% after switching to Atlas. Candidates love the structured process and real-time feedback.",
    author: "Rachel Torres",
    role: "Head of Talent",
    company: "ScaleUp Inc",
    initials: "RT",
    type: "company" as const,
  },
];

const AUTO_SLIDE_INTERVAL = 5000;

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalSlides = testimonials.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, AUTO_SLIDE_INTERVAL);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="bg-canvas py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-highlight-pink">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Loved by candidates and companies
          </h2>
          <p className="mt-4 text-lg text-body">
            See what developers and hiring teams are saying about Atlas.
          </p>
        </div>

        <div
          className="mt-16 overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.author}
                className="w-full shrink-0 px-3"
              >
                <div className="mx-auto flex h-full max-w-xl flex-col rounded-xl border border-hairline bg-canvas p-6">
                  <div className="flex gap-1 text-link">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="h-4 w-4 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-body">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-hairline pt-4">
                    <Avatar size="sm">
                      <AvatarFallback>{testimonial.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium text-ink">
                        {testimonial.author}
                      </div>
                      <div className="text-xs text-mute">
                        {testimonial.role},{" "}
                        <span
                          className={
                            testimonial.type === "candidate"
                              ? "text-link"
                              : "text-violet"
                          }
                        >
                          {testimonial.company}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "w-8 bg-link"
                  : "w-2 bg-hairline-strong hover:bg-mute"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
