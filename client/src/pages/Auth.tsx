import { FormEvent, ReactNode, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useT } from "../i18n/useT";
import { useAppDispatch, useAppSelector } from "../store";
import { clearError, login, signup } from "../store/authSlice";
import { setLang } from "../store/uiSlice";

function Shell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  const { t, lang } = useT();
  const dispatch = useAppDispatch();
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-900 via-brand-700 to-brand-500 p-12 text-white lg:flex">
        <span className="text-2xl font-extrabold">GrowSync</span>
        <div>
          <p className="max-w-sm text-4xl font-extrabold leading-tight">
            {t("auth.tagline")}
          </p>
          <div className="mt-10 grid max-w-xs grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/15 p-4">
              <p className="text-4xl font-medium">47</p>
              <p className="text-xs text-white/80">{t("status.ended")}</p>
            </div>
            <div className="rounded-2xl bg-white/15 p-4">
              <p className="text-4xl font-medium">13</p>
              <p className="text-xs text-white/80">{t("status.running")}</p>
            </div>
          </div>
        </div>
        <span
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-brand-400/30"
        />
      </div>
      <div className="relative flex items-center justify-center p-6">
        <div
          className="absolute right-4 top-4 flex rounded-full bg-white p-0.5 text-xs font-bold"
          role="group"
          aria-label={t("common.language")}
        >
          {(["en", "de"] as const).map((l) => (
            <button
              key={l}
              onClick={() => dispatch(setLang(l))}
              aria-pressed={lang === l}
              className={`rounded-full px-2.5 py-1.5 ${lang === l ? "bg-brand-600 text-white" : "text-brand-700"}`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="card w-full max-w-md !p-8">
          <h1 className="text-2xl font-extrabold text-brand-800">{title}</h1>
          <p className="mb-6 mt-1 text-sm text-brand-600">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

function useAuthForm() {
  const dispatch = useAppDispatch();
  const { err } = useT();
  const { loading, error } = useAppSelector((s) => s.auth);
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);
  return { dispatch, loading, message: err(error) };
}

export function Login() {
  const { t } = useT();
  const { dispatch, loading, message } = useAuthForm();
  const [f, setF] = useState({ email: "", password: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    dispatch(login(f));
  };

  return (
    <Shell title={t("auth.welcome")} subtitle={t("auth.loginSub")}>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label" htmlFor="email">
            {t("common.email")}
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="input"
            value={f.email}
            onChange={(e) => setF({ ...f, email: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="password">
            {t("common.password")}
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            className="input"
            value={f.password}
            onChange={(e) => setF({ ...f, password: e.target.value })}
            required
          />
        </div>
        {message && (
          <p role="alert" className="text-sm font-medium text-red-600">
            {message}
          </p>
        )}
        <button className="btn-primary w-full" disabled={loading}>
          {t("auth.login")}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-brand-700">
        {t("auth.noAccount")}{" "}
        <Link to="/signup" className="font-bold underline">
          {t("auth.signup")}
        </Link>
      </p>
    </Shell>
  );
}

export function Signup() {
  const { t } = useT();
  const { dispatch, loading, message } = useAuthForm();
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    dispatch(signup(f));
  };

  return (
    <Shell title={t("auth.createTitle")} subtitle={t("auth.createSub")}>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label" htmlFor="name">
            {t("auth.fullName")}
          </label>
          <input
            id="name"
            autoComplete="name"
            className="input"
            value={f.name}
            onChange={(e) => setF({ ...f, name: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="email">
            {t("common.email")}
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="input"
            value={f.email}
            onChange={(e) => setF({ ...f, email: e.target.value })}
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="password">
            {t("common.password")}
          </label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            minLength={6}
            placeholder={t("auth.passwordHint")}
            className="input"
            value={f.password}
            onChange={(e) => setF({ ...f, password: e.target.value })}
            required
          />
        </div>
        {message && (
          <p role="alert" className="text-sm font-medium text-red-600">
            {message}
          </p>
        )}
        <button className="btn-primary w-full" disabled={loading}>
          {t("auth.signup")}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-brand-700">
        {t("auth.haveAccount")}{" "}
        <Link to="/login" className="font-bold underline">
          {t("auth.login")}
        </Link>
      </p>
    </Shell>
  );
}
