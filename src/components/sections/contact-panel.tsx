"use client";

import { useState } from "react";
import { contactContent } from "@/content/contact";
import { CommandLink } from "@/components/ui/command-link";

export function ContactPanel({ className }: { className?: string }) {
  const { channels, labels, details } = contactContent;
  const [status, setStatus] = useState("");
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(channels.email);
      setStatus(labels.copied);
    } catch {
      setStatus(labels.fallback);
    }
  }
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        <a
          className="break-all text-22 font-medium tracking-snug text-ink hover:text-gold sm:text-28"
          href={`mailto:${channels.email}`}
        >
          {channels.email}
        </a>
        <button
          type="button"
          onClick={copyAddress}
          className="min-h-11 font-mono text-13 text-gold underline decoration-gold-edge underline-offset-4 hover:decoration-gold"
        >
          {labels.copy}
        </button>
        <span role="status" className="text-14 text-ink-soft">
          {status}
        </span>
      </div>
      <div className="mt-2 flex gap-6">
        <CommandLink external href={channels.linkedin}>
          LinkedIn
        </CommandLink>
        <CommandLink external href={channels.github}>
          GitHub
        </CommandLink>
      </div>
      <dl className="mt-6 space-y-4">
        {(["location", "availability"] as const).map((key) => (
          <div key={key}>
            <dt className="font-mono text-12 uppercase tracking-eyebrow text-ink-muted">
              {labels[key]}
            </dt>
            <dd className="mt-1 text-16 text-ink">{details[key]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
