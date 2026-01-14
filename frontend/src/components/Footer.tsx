import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";
import footerBg from "@/assets/physician-medical-robe-with-stethoscope.png";
const FOOTER_LINKS = {
  company: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Search", href: "/search" },
  ],
  policies: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
  contact: [
    { label: "Mobile: +855 98 71 71 33", href: "tel:+85598717133" },
    { label: "care@healthcarese.asia", href: "mailto:care@healthcarese.asia" },
    { label: "healthcareseaco@gmail.com", href: "mailto:healthcareseaco@gmail.com" },
  ],
};

export const Footer: React.FC = () => {
  return (
    <footer   className="relative overflow-hidden bg-fixed bg-center bg-cover text-white"
      style={{ backgroundImage: `url(${footerBg})` }}>
            <div className="absolute inset-0 bg-linear-to-br from-blue-900/70 via-cyan-800/60  to-emerald-700/60" />
      <div className=" relative z-10  mx-auto max-w-7xl px-6 py-16 lg:py-24">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Contact */}
          <div className="space-y-4">
            <h5 className="text-2xl font-bold">Contact Us</h5>
            <ul className="space-y-2">
              {FOOTER_LINKS.contact.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-emerald-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
              <div className="pt-3 text-sm text-white/80 leading-relaxed">
    <p className="font-semibold text-white">Head Office</p>
    <p>
      105 Wc, Street Lum, Sangkat Toul Sangke, <br />
      Khan Russey Keo, Phnom Penh, <br />
      Kingdom of Cambodia.
    </p>
  </div>

          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h5 className="text-2xl font-bold">Healthcarese.asia</h5>
            <ul className="space-y-2">
              {FOOTER_LINKS.company.map((item, i) => (
                <li key={i}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-emerald-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Newsletter */}
          <div className="space-y-6">
            <div>
              <h5 className="text-2xl font-bold">Policies</h5>
              <ul className="space-y-2 mt-3">
                {FOOTER_LINKS.policies.map((item, i) => (
                  <li key={i}>
                    <a
                      href={item.href}
                      className="transition-colors hover:text-emerald-300"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h5 className="text-2xl font-bold">Subscribe</h5>
              <p className="mt-1 text-sm text-white/80">
                Get the latest updates on new releases and more.
              </p>
              <div className="mt-3 flex max-w-md gap-2">
                <Input
                  type="email"
                  placeholder="Email address"
                  className="flex-1"
                />
                <Button
                  type="button"
                  className="flex items-center gap-2 bg-emerald-300 text-emerald-900 hover:bg-emerald-400"
                >
                  <Mail size={16} />
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/20 pt-6 flex flex-col sm:flex-row justify-between text-sm text-white/70">
          <p>© 2025 Healthcare South East Asia.</p>
          <p className="mt-2 sm:mt-0">Powered by ZAPWMS</p>
        </div>
      </div>
    </footer>
  );
};
