import { Link } from "@tanstack/react-router";
import {
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      style={{ background: "oklch(0.21 0.065 240)" }}
      className="text-white"
    >
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-accent/20 border border-blue-accent/40">
                <Shield className="w-5 h-5 text-blue-accent" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-white font-heading font-bold text-base tracking-wide uppercase">
                  Lakshya Classes
                </span>
                <span className="text-[11px] text-nav-text">
                  Success Starts Here
                </span>
              </div>
            </div>
            <p className="text-sm text-nav-text leading-relaxed mb-6">
              Premier coaching institute for Class 9–12 students. Expert
              guidance in Physics, Chemistry, and Mathematics for JEE & NEET
              preparation.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-blue-accent transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-blue-accent transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919876543210"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-blue-accent transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm uppercase tracking-widest mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: "Home", to: "/" },
                { label: "Courses", to: "/courses" },
                { label: "Admission", to: "/admission" },
                { label: "Student Dashboard", to: "/dashboard" },
                { label: "About Us", to: "/about" },
                { label: "Contact", to: "/contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-nav-text hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm uppercase tracking-widest mb-5">
              Contact Us
            </h4>
            <ul className="flex flex-col gap-3.5">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-blue-accent mt-0.5 shrink-0" />
                <span className="text-sm text-nav-text">+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-accent mt-0.5 shrink-0" />
                <span className="text-sm text-nav-text">
                  Lakshya Classes, Near Main Market, India
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-blue-accent mt-0.5 shrink-0" />
                <span className="text-sm text-nav-text">
                  info@lakshyaclasses.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-blue-accent mt-0.5 shrink-0" />
                <span className="text-sm text-nav-text">
                  Mon–Sat: 7:00 AM – 8:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-nav-text">
            © {currentYear} Lakshya Classes. All rights reserved.
          </p>
          <p className="text-xs text-nav-text">
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
