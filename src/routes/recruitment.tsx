import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Field, TextField } from "@/components/field";
import { PageShell } from "@/components/page-shell";

export const Route = createFileRoute("/recruitment")({
  head: () => ({
    meta: [
      { title: "Recruitment — Join LIPS Family" },
      {
        name: "description",
        content: "Apply to join the LIPS creator family or the LIPS talent agency.",
      },
      { property: "og:title", content: "Recruitment — Join LIPS Family" },
      { property: "og:description", content: "Choose your path and apply to join LIPS." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RecruitmentPage,
});

type Path = "agency" | "family";

function RecruitmentPage() {
  const [path, setPath] = useState<Path>("agency");

  return (
    <PageShell
      eyebrow="Applications open"
      title="Choose your path."
      intro="Apply for representation through the agency or join the creator family. Select one path to begin."
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-5 grid grid-cols-2 gap-3" aria-label="Application type">
          {(["agency", "family"] as Path[]).map((option) => (
            <Button
              key={option}
              type="button"
              variant={path === option ? "brand" : "glass"}
              className="h-auto min-h-16 px-3 py-4 text-center text-xs leading-tight whitespace-normal md:text-sm"
              onClick={() => {
                setPath(option);
              }}
              aria-pressed={path === option}
            >
              Join the {option === "agency" ? "Agency" : "Family"}
            </Button>
          ))}
        </div>

        <form
          onSubmit={(event) => event.preventDefault()}
          className="glass-panel space-y-5 rounded-2xl border border-border p-5 md:p-8"
        >
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
              Selected path
            </p>
            <h2 className="mt-1 font-display text-2xl font-black text-foreground">
              Join the {path === "agency" ? "Agency" : "Family"}
            </h2>
          </div>
          {path === "family" ? (
            <>
              <Field
                id="experience"
                name="experience"
                label="How long have you been streaming?"
                placeholder="For example: 2 years"
                required
                maxLength={100}
              />
              <TextField
                id="content"
                name="content"
                label="What kind of content do you create?"
                placeholder="Tell us about your content and audience"
                required
                maxLength={800}
              />
              <TextField
                id="contribution"
                name="contribution"
                label="What can you bring to the family?"
                help="Share what makes you stand out and how you could help the brand."
                placeholder="Your strengths, ideas, and unique perspective"
                required
                maxLength={1200}
              />
              <Field
                id="platforms"
                name="platforms"
                label="Streaming platforms you use"
                placeholder="MICO, MeetMe, TikTok…"
                required
                maxLength={200}
              />
            </>
          ) : (
            <Field
              id="platform"
              name="platform"
              label="Streaming platform you use"
              placeholder="For example: MICO"
              required
              maxLength={100}
            />
          )}
          <Field
            id="streaming-name"
            name="streamingName"
            label="Streaming name"
            placeholder="Your channel or creator name"
            required
            maxLength={100}
          />
          <Field
            id="email"
            name="email"
            type="email"
            label="Email address"
            placeholder="you@example.com"
            required
            maxLength={254}
            autoComplete="email"
          />
          <Button type="submit" variant="brand" className="h-12 w-full" disabled>
            Application submissions unavailable
          </Button>
        </form>
      </div>
    </PageShell>
  );
}
