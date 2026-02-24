"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Globe,
  ChevronRight,
  Heart,
  Shield,
  CheckCircle,
  Moon,
  Sun,
  Smartphone,
  Headphones,
  Mail,
  Users,
} from "lucide-react";

const Footer = () => {
  const [language, setLanguage] = useState("English (US)");
  const [currency, setCurrency] = useState("USD");
  const [theme, setTheme] = useState<"light" | "dark">("light");


  return (
    <footer className="relative mt-auto bg-gradient-to-b from-white to-gray-50 border-t border-gray-100">
      {/* Premium Top Border */}
      <div className="h-1 bg-gradient-to-r from-amber-400 via-rose-500 to-purple-600"></div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #000 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        ></div>
      </div>

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 lg:py-24">
        {/* Main Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          {[
            {
              title: "Company",
              links: [
                "About",
                "Careers",
                "Press",
                "Investors",
                "Gift Cards",
                "Airbnb.org",
              ],
            },
            {
              title: "Community",
              links: [
                "Diversity & Belonging",
                "Accessibility",
                "Frontline Stays",
                "Referrals",
                "Airbnb Associates",
              ],
            },
            {
              title: "Hosting",
              links: [
                "Host your home",
                "Host an Experience",
                "Responsible hosting",
                "Resource Center",
                "Community Center",
              ],
            },
            {
              title: "Support",
              links: [
                "Help Center",
                "Safety Information",
                "Cancellation options",
                "COVID-19 Response",
                "Report concern",
              ],
            },
          ].map((column, index) => (
            <div key={index} className="group">
              <h4 className="font-bold text-gray-900 mb-6 text-lg flex items-center gap-2">
                <div className="w-1 h-6 bg-gradient-to-b from-amber-400 to-rose-500 rounded-full"></div>
                {column.title}
              </h4>
              <ul className="space-y-4">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={`/${link.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-gray-600 hover:text-gray-900 transition-colors duration-300 flex items-center group/link"
                    >
                      <ChevronRight className="w-4 h-4 mr-2 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all" />
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-gray-200">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            {/* Left */}
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12">
              <div className="flex items-center gap-4">
                <div className="text-sm text-gray-600">
                  © {new Date().getFullYear()} Airbnb, Inc.
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                  <span className="text-sm text-gray-600">Premium</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-6">
                {[
                  "Privacy",
                  "Terms",
                  "Sitemap",
                  "Company details",
                  "Cookie preferences",
                ].map((item) => (
                  <Link
                    key={item}
                    href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors relative group/link"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-rose-500 group-hover/link:w-full transition-all duration-300"></span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right - Controls */}
            <div className="flex flex-wrap items-center gap-6">
              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 hover:border-gray-300 bg-white hover:shadow-md transition-all group/theme"
              >
                {theme === "light" ? (
                  <>
                    <Moon className="w-4 h-4 text-gray-600 group-hover/theme:text-gray-900" />
                    <span className="text-sm text-gray-600 group-hover/theme:text-gray-900">
                      Dark mode
                    </span>
                  </>
                ) : (
                  <>
                    <Sun className="w-4 h-4 text-amber-600" />
                    <span className="text-sm text-amber-600">Light mode</span>
                  </>
                )}
              </button>

              {/* Language Selector */}
              <div className="relative group">
                <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 hover:border-gray-300 bg-white hover:shadow-md transition-all">
                  <Globe className="w-4 h-4 text-gray-600" />
                  <span className="text-sm text-gray-600">{language}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 rotate-90" />
                </button>
                <div className="absolute bottom-full right-0 mb-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  {[
                    "English (US)",
                    "Español",
                    "Français",
                    "Deutsch",
                    "Italiano",
                    "Português",
                  ].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 first:rounded-t-xl last:rounded-b-xl transition-colors flex items-center justify-between"
                    >
                      <span className="text-gray-700">{lang}</span>
                      {language === lang && (
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Currency Selector */}
              <div className="relative group">
                <button className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 hover:border-gray-300 bg-white hover:shadow-md transition-all">
                  <span className="text-sm font-medium">$ {currency}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400 rotate-90" />
                </button>
                <div className="absolute bottom-full right-0 mb-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  {["USD", "EUR", "GBP", "JPY", "CAD", "AUD"].map((curr) => (
                    <button
                      key={curr}
                      onClick={() => setCurrency(curr)}
                      className="w-full px-4 py-3 text-left hover:bg-gray-50 first:rounded-t-xl last:rounded-b-xl transition-colors flex items-center justify-between"
                    >
                      <span className="text-gray-700">{curr}</span>
                      {currency === curr && (
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Social & Support */}
              <div className="flex items-center gap-3">
                <button className="p-2 rounded-full border border-gray-200 hover:border-gray-300 bg-white hover:shadow-md transition-all group/social">
                  <Headphones className="w-4 h-4 text-gray-600 group-hover/social:text-gray-900" />
                </button>
                <button className="p-2 rounded-full border border-gray-200 hover:border-gray-300 bg-white hover:shadow-md transition-all group/social">
                  <Smartphone className="w-4 h-4 text-gray-600 group-hover/social:text-gray-900" />
                </button>
                <button className="p-2 rounded-full border border-gray-200 hover:border-gray-300 bg-white hover:shadow-md transition-all group/social">
                  <Mail className="w-4 h-4 text-gray-600 group-hover/social:text-gray-900" />
                </button>
                <button className="p-2 rounded-full border border-gray-200 hover:border-gray-300 bg-white hover:shadow-md transition-all group/social">
                  <Users className="w-4 h-4 text-gray-600 group-hover/social:text-gray-900" />
                </button>
              </div>
            </div>
          </div>

          {/* App Store Badges - Premium Version */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div>
                <p className="text-gray-700 font-medium mb-4">
                  Experience luxury on the go
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-gray-900 to-black text-white px-6 py-3 hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95">
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 via-amber-500/10 to-rose-500/0 group-hover:from-amber-500/20 group-hover:via-amber-500/40 group-hover:to-rose-500/20 transition-all duration-500"></div>
                    <div className="relative flex items-center gap-3">
                      <AppleLogo className="w-6 h-6" />
                      <div className="text-left">
                        <div className="text-xs opacity-80">
                          Download on the
                        </div>
                        <div className="font-bold text-sm">App Store</div>
                      </div>
                    </div>
                  </button>
                  <button className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-gray-900 to-black text-white px-6 py-3 hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/10 to-blue-500/0 group-hover:from-purple-500/20 group-hover:via-purple-500/40 group-hover:to-blue-500/20 transition-all duration-500"></div>
                    <div className="relative flex items-center gap-3">
                      <PlayStoreLogo className="w-6 h-6" />
                      <div className="text-left">
                        <div className="text-xs opacity-80">Get it on</div>
                        <div className="font-bold text-sm">Google Play</div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="text-center md:text-right">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200">
                  <Shield className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-semibold text-emerald-700">
                    Secure Payment
                  </span>
                </div>
                <p className="mt-3 text-sm text-gray-600 max-w-md">
                  Your security and privacy are our priority. All transactions
                  are encrypted and protected.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Helper components for logos
const AppleLogo = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.31-2.33 1.05-3.11z" />
  </svg>
);

const PlayStoreLogo = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 20.5v-17c0-.59.34-1.11.86-1.4l11.65 11.65L3.86 21.91c-.52-.29-.86-.81-.86-1.41m16.21-10.21c.39-.26.79-.51 1.19-.76.4-.25.8-.5 1.2-.75.18-.1.38-.16.59-.16.36 0 .69.2.87.5.18.3.18.67 0 .97L18.5 12l4.56 2.6c.18.3.18.67 0 .97-.18.3-.51.5-.87.5-.21 0-.41-.06-.59-.16-.4-.25-.8-.5-1.2-.75-.4-.25-.8-.5-1.19-.76l-3.97-2.31-3.97 2.31c-.39.26-.79.51-1.19.76l-4.56 2.6 11.65 11.65c.52-.29.86-.81.86-1.41v-17c0-.59-.34-1.11-.86-1.4L8.46 12l6.78 3.94 3.97-2.31z" />
  </svg>
);

const Mountain = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M3 20h18L14 6l-4 6-3-8-4 8v8z" />
  </svg>
);

export default Footer;
