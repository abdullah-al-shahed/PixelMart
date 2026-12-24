"use client";

import { useState } from "react";
import { toast } from "sonner";
import { api, ApiClientError } from "@/lib/api";
import { Button } from "@/components/ui/button";

const inputCls =
  "h-11 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await api("/contact", {
        method: "POST",
        body: { name, email, message },
        auth: false,
      });
      setSent(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      toast.error(err instanceof ApiClientError ? err.message : "Could not send your message");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center">
        <h2 className="text-xl font-semibold">Message sent</h2>
        <p className="mt-1 text-muted-foreground">Thanks for reaching out. We will get back to you by email.</p>
        <Button className="mt-5" variant="outline" onClick={() => setSent(false)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border bg-card p-6">
      <div className="space-y-1.5">
        <label htmlFor="c-name" className="text-sm font-medium">Name</label>
        <input id="c-name" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} maxLength={60} className={inputCls} />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="c-email" className="text-sm font-medium">Email</label>
        <input id="c-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className={inputCls} />
      </div>
      <div className="space-y-1.5">
        <label htmlFor="c-message" className="text-sm font-medium">Message</label>
        <textarea
          id="c-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          minLength={10}
          maxLength={1000}
          rows={5}
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <p className="text-right text-xs text-muted-foreground">{message.length}/1000</p>
      </div>
      <Button type="submit" size="lg" className="w-full" isDisabled={sending}>
        {sending ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}