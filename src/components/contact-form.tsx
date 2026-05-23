"use client";

import * as React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [busy, setBusy] = React.useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return toast.error("Fill in all fields");
    setBusy(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error("Failed");
      toast.success("Thanks! We'll get back to you soon.");
      setName(""); setEmail(""); setMessage("");
    } catch {
      toast.error("Failed to send. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4 rounded-3xl border border-border bg-card p-8">
      <div>
        <Label className="text-xs">Your name</Label>
        <Input className="mt-2" value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div>
        <Label className="text-xs">Email</Label>
        <Input className="mt-2" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div>
        <Label className="text-xs">Message</Label>
        <Textarea className="mt-2 min-h-[140px]" value={message} onChange={(e) => setMessage(e.target.value)} required />
      </div>
      <Button type="submit" variant="gradient" size="lg" className="w-full" disabled={busy}>
        {busy ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
