"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input, TextArea } from "@/components/ui/Input";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setStatus("error");
        setMessage(result.error ?? "Something went wrong.");
        return;
      }

      form.reset();
      setStatus("sent");
      setMessage("Thank you. We will reply soon.");
    } catch {
      setStatus("error");
      setMessage("Could not send the message. Please try again.");
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <p className="mb-3 text-xs tracking-[0.25em] text-[#9a3412]">INQUIRY</p>
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
        Let’s connect.
      </h1>
      <p className="mt-4 text-neutral-600">
        For acquisitions, studio visits, or press, send a note. We read every
        message.
      </p>

      <form onSubmit={onSubmit} className="mt-10 space-y-5">
        <Input name="name" label="Name" required autoComplete="name" />
        <Input
          name="email"
          type="email"
          label="Email"
          required
          autoComplete="email"
        />
        <TextArea
          name="message"
          label="Message"
          required
          minLength={10}
          placeholder="Tell us which work you are inquiring about."
        />
        <Button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </Button>
        {message ? (
          <p
            className={
              status === "error" ? "text-sm text-red-700" : "text-sm text-neutral-600"
            }
          >
            {message}
          </p>
        ) : null}
      </form>
    </div>
  );
}
