import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Field, Notice, PrimaryButton, Screen, TopBar } from "@/components/acaso/ui";
import { useStore } from "@/lib/store";
import { DEMO_PASSWORD, SAMPLE_STUDENTS } from "@/lib/data";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Log in — Acaso" }, { name: "description", content: "Acaso student marketplace." }, { property: "og:title", content: "Log in — Acaso" }, { property: "og:description", content: "Buy and sell with verified students." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Login,
});

function Login() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = login(email, password);
    if (err) setError(err); else void navigate({ to: "/home" });
  };
  return (
    <Screen>
      <TopBar title="Log in" />
      <h2 className="text-3xl font-medium">Welcome back</h2>
      <p className="mb-6 mt-1 text-muted-foreground">Log in with your student email.</p>
      <form onSubmit={submit} className="space-y-4">
        <Field label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Field label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <Notice>{error}</Notice>}
        <div className="text-right"><Link to="/forgot-password" className="text-sm text-primary">Forgot password?</Link></div>
        <PrimaryButton type="submit">Log in</PrimaryButton>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">New here? <Link to="/register" className="text-primary">Create an account</Link></p>
      <div className="mt-8 rounded-3xl bg-card p-4">
        <p className="mb-3 text-sm font-medium">Demo accounts (password: {DEMO_PASSWORD})</p>
        <div className="space-y-2">
          {SAMPLE_STUDENTS.map((s) => (
            <button key={s.id} type="button" onClick={() => { setEmail(s.email); setPassword(DEMO_PASSWORD); }} className="flex w-full items-center justify-between gap-2 rounded-2xl bg-surface px-4 py-2 text-left text-sm">
              <span className="min-w-0 truncate">{s.fullName} · {s.institution.replace("University of ", "Uni ")} · {s.level}L</span>
              <span className={s.verified ? "shrink-0 text-primary" : "shrink-0 text-destructive"}>{s.verified ? "Verified" : "Unverified"}</span>
            </button>
          ))}
        </div>
      </div>
    </Screen>
  );
}
