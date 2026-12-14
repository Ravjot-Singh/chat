import { useId } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

// Centred card used by the login and signup pages.
function AuthLayout({ subtitle, footer, children }) {
  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-ci-page px-4 py-10">
      <div className="absolute inset-x-0 top-0 h-56 bg-ci-band" aria-hidden="true" />

      <ThemeToggle className="absolute right-4 top-4 grid size-10 place-items-center rounded-full text-ci-band-text transition-colors hover:bg-ci-bar-hover" />

      <div className="relative w-full max-w-sm rounded-xl bg-ci-card p-8 shadow-lg ring-1 ring-ci-border">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="flex items-center gap-2">
            <Logo className="size-9 rounded-xl" iconClassName="size-5" />
            <span className="text-xl font-semibold text-ci-text-strong">Chat-In</span>
          </div>
          <p className="mt-2 text-sm text-ci-muted">{subtitle}</p>
        </div>

        {children}

        <p className="mt-6 text-center text-sm text-ci-muted">{footer}</p>
      </div>
    </div>
  );
}

export function AuthField({ label, icon, ...inputProps }) {
  const id = useId();
  const Icon = icon;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ci-text">
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3 top-1/2 size-4.5 -translate-y-1/2 text-ci-muted" />
        <input
          id={id}
          {...inputProps}
          className="w-full rounded-lg border border-ci-field-border bg-ci-field py-2.5 pl-10 pr-3 text-ci-text outline-none placeholder:text-ci-placeholder focus:border-ci-accent focus:ring-2 focus:ring-ci-accent/30"
        />
      </div>
    </div>
  );
}

export const authButtonClass =
  "flex w-full justify-center rounded-lg bg-ci-accent py-2.5 font-medium text-ci-on-accent transition-colors hover:bg-ci-accent-hover disabled:opacity-60";

export const authLinkClass = "font-medium text-ci-accent hover:underline";

export default AuthLayout;
