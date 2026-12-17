"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useT } from "@/lib/language";
import { DEMO_USER, signIn } from "./store";

type Errors = { email?: string; password?: string; form?: string };

export function Login() {
  const t = useT();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!email.trim()) next.email = "Enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(email.trim())) next.email = "Enter an email address in the format name@example.com.";
    if (!password) next.password = "Enter your password.";
    if (!next.email && !next.password) {
      if (signIn(email, password)) return router.push("/demo/taskflow/dashboard");
      next.form = "The email address or password is incorrect.";
    }
    setErrors(next);
  }

  return (
    <div className="card tf-login">
      <h1 style={{ fontSize: "1.6rem" }}>{t("Sign in")}</h1>
      <div className="note small">
        <span>{t("Demo account:")} <code>{DEMO_USER.email}</code></span>
        <span>{t("Password")}: <code>{DEMO_USER.password}</code></span>
      </div>
      <form className="tf-form" noValidate onSubmit={submit}>
        {errors.form && <p className="error" role="alert">{t(errors.form)}</p>}
        <div className="field">
          <label htmlFor="email">{t("Email address")}</label>
          <input id="email" className="input" type="email" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
          {errors.email && <p className="error" id="email-error">{t(errors.email)}</p>}
        </div>
        <div className="field">
          <label htmlFor="password">{t("Password")}</label>
          <input id="password" className="input" type="password" autoComplete="off" value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={!!errors.password} aria-describedby={errors.password ? "password-error" : undefined} />
          {errors.password && <p className="error" id="password-error">{t(errors.password)}</p>}
        </div>
        <button className="btn primary" type="submit">{t("Sign in")}</button>
      </form>
    </div>
  );
}
