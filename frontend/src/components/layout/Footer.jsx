import { Link } from "react-router-dom";

const productLinks = [
  {
    label: "Features",
    href: "#features",
  },
  {
    label: "Resume Analyzer",
    href: "#features",
  },
  {
    label: "AI Interview",
    href: "#features",
  },
  {
    label: "Coding Practice",
    href: "#features",
  },
];

const companyLinks = [
  {
    label: "About",
    to: "/about",
  },
  {
    label: "Contact",
    to: "/contact",
  },
];

const accountLinks = [
  {
    label: "Login",
    to: "/login",
  },
  {
    label: "Sign Up",
    to: "/register",
  },
];

function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

        {/* Main Footer */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-1">

            <Link
              to="/"
              className="text-2xl font-bold text-blue-400"
            >
              PrepGenius AI
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-7 text-slate-400">
              An AI-powered placement preparation platform designed to
              help students prepare smarter and become placement ready.
            </p>

          </div>

          {/* Product */}
          <div>

            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
              Product
            </h3>

            <ul className="mt-5 space-y-3">

              {productLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-cyan-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}

            </ul>

          </div>

          {/* Company */}
          <div>

            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
              Company
            </h3>

            <ul className="mt-5 space-y-3">

              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-400 transition hover:text-cyan-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

            </ul>

          </div>

          {/* Account */}
          <div>

            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
              Account
            </h3>

            <ul className="mt-5 space-y-3">

              {accountLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-400 transition hover:text-cyan-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}

            </ul>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © 2026 PrepGenius AI. All rights reserved.
          </p>

          <p>
            Built for smarter placement preparation.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;