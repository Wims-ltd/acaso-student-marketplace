import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MailCheck } from "lucide-react";
import { Field, PrimaryButton, Screen, TopBar } from "@/components/acaso/ui";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset password — Acaso" }, { name: "description", content: "Acaso student marketplace." }, { property: "og:title", content: "Reset password — Acaso" }, { property: "og:description", content: "Buy and sell with verified students." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Forgot,
});

function Forgot() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <Screen>
      <TopBar title="Forgot password" />
      {sent ? (
        <div className="pt-10 text-center">
          <div className="mx-auto grid size-24 place-items-center rounded-full bg-primary text-primary-foreground"><MailCheck className="size-10" /></div>
          <h2 className="mt-6 text-2xl font-medium">Check your inbox</h2>
          <p className="mt-2 text-muted-foreground">If an account exists for {email}, we've sent a reset link. (Simulated in this demo.)</p>
          <Link to="/login" className="mt-8 flex h-14 items-center justify-center rounded-full bg-primary text-primary-foreground">Back to login</Link>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
          <p className="text-muted-foreground">Enter your student email and we'll send you a link to reset your password.</p>
          <Field label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <PrimaryButton type="submit">Send reset link</PrimaryButton>
        </form>
      )}
    </Screen>
  );
}
