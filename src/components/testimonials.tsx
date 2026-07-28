import { Section, SectionContent } from "@/components/ui/section";

const testimonials = [
  {
    quote:
      "Lenis cut our prospecting time in half. We went from chasing cold lists to starting every week with qualified conversations.",
    name: "Maya Chen",
    role: "VP of Sales",
    company: "Vercel",
    logo: "https://www.google.com/s2/favicons?domain=vercel.com&sz=64",
  },
  {
    quote:
      "The AI lead scoring is uncannily accurate. Our close rate jumped because reps only spend time on people who actually fit.",
    name: "Jordan Hale",
    role: "Head of Growth",
    company: "Airtable",
    logo: "https://www.google.com/s2/favicons?domain=airtable.com&sz=64",
  },
  {
    quote:
      "We plugged Lenis into our stack in an afternoon. Outreach runs on autopilot and the pipeline finally feels predictable.",
    name: "Sam Okonkwo",
    role: "Founder",
    company: "Linear",
    logo: "https://www.google.com/s2/favicons?domain=linear.app&sz=64",
  },
];

export function Testimonials() {
  return (
    <Section>
      <SectionContent className="border-none px-px py-0 bg-repeat-y bg-[repeating-linear-gradient(to_bottom,var(--border)_0_50%,transparent_50%_100%)] bg-size-[100%_20px]">
        <div className="bg-background py-24 flex flex-col items-center gap-12 overflow-hidden">
          <div className="px-6">
            <h2 className="text-center mb-1 text-2xl font-medium tracking-normal text-pretty text-foreground sm:text-3xl">
              Loved by modern sales teams
            </h2>
            <p className="text-center text-muted-foreground text-xl max-w-2xl">
              Hear how teams use Lenis to find better leads and close faster.
            </p>
          </div>
          <div className="bg-linear-to-b from-transparent via-border to-transparent grid gap-px sm:grid-cols-3">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="bg-background flex flex-col justify-between gap-8 p-6"
              >
                <p className="text-lg font-medium tracking-normal text-pretty text-foreground">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <footer className="flex items-center gap-3">
                  <img
                    src={testimonial.logo}
                    alt={testimonial.company}
                    className="h-5 w-auto max-w-20 object-contain opacity-70 grayscale"
                  />
                  <div className="min-w-0">
                    <cite className="block text-sm font-medium not-italic text-foreground">
                      {testimonial.name}
                    </cite>
                    <span className="block text-sm text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
