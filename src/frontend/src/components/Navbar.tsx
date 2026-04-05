import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Menu, Shield, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Courses", to: "/courses" },
  { label: "Admission", to: "/admission" },
  { label: "Dashboard", to: "/dashboard" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { login, clear, identity, isInitializing } = useInternetIdentity();
  const isLoggedIn = !!identity;

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background:
          "linear-gradient(to right, oklch(0.21 0.065 240), oklch(0.26 0.075 240))",
      }}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
            data-ocid="nav.link"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-accent/20 border border-blue-accent/40">
              <Shield className="w-5 h-5 text-blue-accent" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-white font-heading font-bold text-base tracking-wide uppercase">
                Lakshya Classes
              </span>
              <span
                className="text-[11px]"
                style={{ color: "oklch(var(--nav-muted))" }}
              >
                Success Starts Here
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-medium transition-colors hover:text-white"
                style={{ color: "oklch(var(--nav-text))" }}
                activeProps={{
                  style: {
                    color: "white",
                    borderBottom: "2px solid oklch(var(--blue-accent))",
                  },
                }}
                activeOptions={{ exact: link.to === "/" }}
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            {isInitializing ? null : isLoggedIn ? (
              <Button
                variant="outline"
                size="sm"
                onClick={clear}
                className="rounded-full border-white/40 text-white hover:bg-white/10 hover:text-white bg-transparent text-sm px-5"
                data-ocid="nav.secondary_button"
              >
                Logout
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={login}
                className="rounded-full border-white/40 text-white hover:bg-white/10 hover:text-white bg-transparent text-sm px-5"
                data-ocid="nav.secondary_button"
              >
                Student Login
              </Button>
            )}
            <Link to="/admission">
              <Button
                size="sm"
                className="rounded-full text-white font-semibold text-sm px-5"
                style={{ background: "oklch(var(--blue-accent))" }}
                data-ocid="nav.primary_button"
              >
                Apply Now
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="lg:hidden text-white p-2 rounded-md"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {menuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-white/10"
            style={{ background: "oklch(0.21 0.065 240)" }}
          >
            <nav
              className="container mx-auto px-4 py-4 flex flex-col gap-1"
              aria-label="Mobile navigation"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-nav-text text-sm font-medium py-2.5 px-3 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                  onClick={() => setMenuOpen(false)}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-white/10">
                {isLoggedIn ? (
                  <Button
                    variant="outline"
                    onClick={() => {
                      clear();
                      setMenuOpen(false);
                    }}
                    className="rounded-full border-white/40 text-white hover:bg-white/10 bg-transparent w-full"
                    data-ocid="nav.secondary_button"
                  >
                    Logout
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    onClick={() => {
                      login();
                      setMenuOpen(false);
                    }}
                    className="rounded-full border-white/40 text-white hover:bg-white/10 bg-transparent w-full"
                    data-ocid="nav.secondary_button"
                  >
                    Student Login
                  </Button>
                )}
                <Link to="/admission" onClick={() => setMenuOpen(false)}>
                  <Button
                    className="rounded-full text-white font-semibold w-full"
                    style={{ background: "oklch(var(--blue-accent))" }}
                    data-ocid="nav.primary_button"
                  >
                    Apply Now
                  </Button>
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
