import { TicketCheck, Handshake } from "lucide-react";

const features = [
  {
    icon: TicketCheck,
    title: "Smart Ticketing",
    desc: "Dynamic pricing, early bird specials, and secured QR code ticket delivery.",
  },
  {
    icon: Handshake,
    title: "Sponsorship Management",
    desc: "Track sponsor engagement and provide valuable ROI reports for your partners.",
  },
];

export default function WhyChoose() {
  return (
    <div className="px-6 md:px-12 py-16 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto">
        <div>
          <p className="text-red-500 text-sm font-medium mb-2">Why Choose Us</p>
          <h2 className="text-2xl md:text-3xl font-bold mb-8 leading-snug text-gray-900">
            Everything you need to host like a pro
          </h2>

          <div className="space-y-4">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div
                  key={i}
                  className="flex items-start gap-4 bg-gray-100 p-5 rounded-xl hover:shadow-sm transition-shadow"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-red-100 text-red-500 rounded-full shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{f.title}</h3>
                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="w-full">
          <img
            src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30"
            alt="Event crowd"
            className="rounded-2xl h-[300px] md:h-[380px] w-full object-cover shadow-md"
          />
        </div>
      </div>
    </div>
  );
}
