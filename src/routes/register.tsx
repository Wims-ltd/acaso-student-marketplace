import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { BadgeCheck, ShieldAlert } from "lucide-react";
import { Field, Notice, PrimaryButton, Screen, Select, TopBar } from "@/components/acaso/ui";
import { useStore } from "@/lib/store";
import { INSTITUTIONS, LEVELS, type Level } from "@/lib/types";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — Acaso" }, { name: "description", content: "Acaso student marketplace." }, { property: "og:title", content: "Create account — Acaso" }, { property: "og:description", content: "Buy and sell with verified students." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Register,
});

function Register() {
  const { register } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [f, setF] = useState({ fullName: "", email: "", password: "", institution: INSTITUTIONS[0] as string, course: "", level: 100 as Level });
  const [error, setError] = useState<string | null>(null);
  const isStudentEmail = /\.edu(\.ng)?$/i.test(f.email.split("@")[1] ?? "");

  return (
    <Screen>
      <TopBar title={step === 1 ? "Sign up" : "Student profile"} />
      <div className="mb-6 flex gap-2">{[1, 2].map((i) => <div key={i} className={"h-1.5 flex-1 rounded-full " + (i <= step ? "bg-primary" : "bg-surface")} />)}</div>
      {step === 1 ? (
        <form onSubmit={(e) => { e.preventDefault(); if (f.password.length < 6) return setError("Password must be at least 6 characters."); setError(null); setStep(2); }} className="space-y-4">
          <h2 className="text-3xl font-medium">Join Acaso</h2>
          <p className="text-muted-foreground">Use your institution email (.edu.ng) to get verified instantly.</p>
          <Field label="Full name" value={f.fullName} onChange={(e) => setF({ ...f, fullName: e.target.value })} required maxLength={80} />
          <Field label="Email" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required maxLength={120} />
          <Field label="Password" type="password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required />
          {error && <Notice>{error}</Notice>}
          <PrimaryButton type="submit">Continue</PrimaryButton>
          <p className="text-center text-sm text-muted-foreground">Have an account? <Link to="/login" className="text-primary">Log in</Link></p>
        </form>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); const err = register(f); if (err) setError(err); else void navigate({ to: "/home" }); }} className="space-y-4">
          <Field label="Full name" value={f.fullName} onChange={(e) => setF({ ...f, fullName: e.target.value })} required />
          <Field label="Email" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required />
          <Select label="Institution" value={f.institution} onChange={(v) => setF({ ...f, institution: v })} options={INSTITUTIONS.map((i) => ({ value: i, label: i }))} />
          <Field label="Course of study" value={f.course} onChange={(e) => setF({ ...f, course: e.target.value })} required maxLength={80} placeholder="e.g. Computer Science" />
          <div>
            <span className="mb-2 block text-sm text-muted-foreground">Academic level</span>
            <div className="flex gap-2">{LEVELS.map((l) => (
              <button type="button" key={l} onClick={() => setF({ ...f, level: l })} className={"h-12 flex-1 rounded-full text-sm " + (f.level === l ? "bg-primary text-primary-foreground" : "bg-card")}>{l}</button>
            ))}</div>
          </div>
          <div className="flex items-start gap-3 rounded-3xl bg-card p-4">
            {isStudentEmail ? <BadgeCheck className="size-6 shrink-0 text-primary" /> : <ShieldAlert className="size-6 shrink-0 text-destructive" />}
            <div className="text-sm">
              <p className="font-medium">Verification status: {isStudentEmail ? "Verified student" : "Unverified"}</p>
              <p className="text-muted-foreground">{isStudentEmail ? "Your institution email confirms you're a student. You can buy and sell." : "Non-institution email. You can browse and buy, but can't publish listings until verified."}</p>
            </div>
          </div>
          {error && <Notice>{error}</Notice>}
          <div className="flex gap-3">
            <PrimaryButton type="button" variant="soft" className="w-1/3" onClick={() => setStep(1)}>Back</PrimaryButton>
            <PrimaryButton type="submit">Finish</PrimaryButton>
          </div>
        </form>
      )}
    </Screen>
  );
}
