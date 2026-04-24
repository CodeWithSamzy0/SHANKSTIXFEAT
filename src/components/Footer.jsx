import { ArrowRight } from "lucide-react";

const socials = [
  {
    label: "Facebook",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 106.33 6.34V8.69a8.26 8.26 0 004.83 1.54V6.78a4.85 4.85 0 01-1.06-.09z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <div className="bg-[#1a1a1a] text-white rounded-t-3xl overflow-hidden">

    
      <div className="text-center px-5 py-10 border-b border-[#2a2a2a]">
        <h2 className="text-xl md:text-2xl font-semibold mb-2">Create your first Event</h2>
        <p className="text-gray-500 text-sm max-w-sm mx-auto mb-5 leading-relaxed">
          Your first event is waiting to happen! Build your page, set up tickets,
          and get ready to host something unforgettable.
        </p>
        <button className="bg-red-600 hover:bg-red-700 transition-colors px-7 py-2 rounded-md text-sm font-medium">
          Get Started
        </button>
      </div>

      
      <div className="px-5 md:px-10 py-10">
        <div className="flex flex-col md:flex-row md:justify-between gap-10">

          
          <div className="md:w-56 shrink-0">
            <p className="text-white text-sm font-semibold mb-3">Sign Up for our Newsletter</p>
            <div className="flex items-stretch rounded-md overflow-hidden border border-[#3a3a3a] focus-within:border-red-600 transition-colors">
              <input
                type="email"
                placeholder="Enter your Email Address"
                className="flex-1 bg-[#2a2a2a] text-white text-xs px-3 py-2.5 outline-none placeholder-gray-600 min-w-0"
              />
              <button className="bg-red-600 hover:bg-red-700 transition-colors px-3 flex items-center justify-center shrink-0">
                <ArrowRight size={14} className="text-white" />
              </button>
            </div>
          </div>

         
          <div className="grid grid-cols-3 gap-6 md:gap-12">

            <div>
              <p className="text-white text-sm font-semibold mb-4">Company</p>
              <ul className="space-y-2.5">
                {["About us", "FAQs", "Work With us", "Explore Events", "Our Features"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-500 text-xs hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-white text-sm font-semibold mb-4">Our Services</p>
              <ul className="space-y-2.5">
                {["Event Ticketing", "Events Sponsorships", "Check-in Management", "Terms & Conditions", "Privacy Policy"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-500 text-xs hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-white text-sm font-semibold mb-4">Follow us</p>
              <ul className="space-y-2.5">
                {socials.map(({ label, href, svg }) => (
                  <li key={label}>
                    <a href={href} className="text-gray-500 text-xs hover:text-white transition-colors flex items-center gap-2">
                      {svg}
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#2a2a2a] py-4 px-6 text-center">
        <p className="text-gray-600 text-xs">
          Copyright &copy; 2025. Shanks Tix. All rights reserved.
        </p>
      </div>

    </div>
  );
}