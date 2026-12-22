"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { links } from "@/lib/content";

type Status = "idle" | "sending" | "sent" | "failed";

const field =
  "mt-2 w-full rounded-xl border border-[#77736c] bg-raised px-4 py-3.5 text-bone transition-colors focus:border-signal focus:outline-2 focus:outline-offset-0 focus:outline-signal";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be blocked. The address is still visible and selectable.
    }
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    data.append("access_key", "623e94a2-421d-4426-b025-3b4839ec98f7");
    data.append("subject", `Portfolio message from ${data.get("name")}`);

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const result = await response.json();
      if (!result.success) throw new Error("Message was not accepted");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="bg-signal text-night">
      <div className="shell pt-24 md:pt-36">
        <h2 className="display text-[clamp(3rem,10.2vw,10rem)] uppercase leading-[0.9]">Get in touch</h2>

        <div className="mt-14 grid gap-x-16 gap-y-14 md:mt-20 lg:grid-cols-2">
          <div>
            <p className="max-w-[34ch] text-xl leading-relaxed font-medium md:text-2xl md:leading-relaxed">
              Questions about my work, or something you want built? Email me, or use the form.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-2">
              <a href={`mailto:${links.email}`} className="text-lg font-semibold underline decoration-1 underline-offset-4 focus-visible:outline-night sm:text-2xl">
                {links.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? "Email copied" : "Copy email"}
                className="grid size-12 place-items-center rounded-full transition-colors hover:bg-night hover:text-bone focus-visible:outline-night"
              >
                {copied ? <Check size={20} strokeWidth={1.75} /> : <Copy size={20} strokeWidth={1.75} />}
              </button>
            </div>
            <div className="mt-4 flex gap-8 text-lg font-semibold">
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-3 focus-visible:outline-night">
                <GithubIcon className="size-5" /> <span className="reveal-line">GitHub</span>
              </a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-3 focus-visible:outline-night">
                <LinkedinIcon className="size-5" /> <span className="reveal-line">LinkedIn</span>
              </a>
            </div>
          </div>

          <form onSubmit={submit} className="rounded-3xl bg-night p-6 text-bone md:p-10">
            <label className="block font-medium">
              Name
              <input type="text" name="name" autoComplete="name" required className={field} />
            </label>
            <label className="mt-6 block font-medium">
              Email
              <input type="email" name="email" autoComplete="email" required className={field} />
            </label>
            <label className="mt-6 block font-medium">
              Message
              <textarea name="message" rows={5} required className={`${field} resize-y`} />
            </label>
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-8 w-full rounded-full bg-bone px-6 py-4 font-semibold text-night transition-colors hover:bg-signal disabled:cursor-wait disabled:bg-soft"
            >
              {status === "sending" ? "Sending" : "Send message"}
            </button>
            <p role="status" className={`${status === "failed" ? "text-[#ff9a74]" : "text-soft"} ${status === "sent" || status === "failed" ? "mt-4" : ""}`}>
              {status === "sent" && "Message sent. I'll reply by email."}
              {status === "failed" && `Your message didn't send. Try again, or email ${links.email}.`}
            </p>
          </form>
        </div>

        <footer className="mt-20 border-t border-night/30 py-7 font-medium">
          © {new Date().getFullYear()} Shahriar Sakib
        </footer>
      </div>
    </section>
  );
}
