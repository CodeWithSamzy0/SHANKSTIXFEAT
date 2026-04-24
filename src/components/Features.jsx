import { PlusCircle, Megaphone, Ticket } from "lucide-react";

const data = [
  {
    title: "Create",
    icon: PlusCircle,
    desc: "Design your event page in minutes with our intuitive builder. Customize tickets and VIP packages.",
  },
  {
    title: "Promote",
    icon: Megaphone,
    desc: "Reach more people with built-in marketing tools, social sharing and SEO-optimized listings.",
  },
  {
    title: "Sell",
    icon: Ticket,
    desc: "Manage sales in real-time. Secure payments, instant payout, and detailed analytics.",
  },
];

export default function Features() {
  return (
    <div className="bg-gray-100 py-14 px-6 md:px-12 text-center">
      <h2 className="text-xl md:text-2xl font-bold tracking-wide uppercase">
        START YOUR JOURNEY{" "}
        <span className="text-red-500 italic normal-case font-bold">Today</span>
      </h2>

      <p className="text-sm text-gray-500 mt-3 max-w-md mx-auto leading-relaxed">
        The most powerful suite of event management tool design to help you create,
        promote, and sell tickets with ease.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
        {data.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition-shadow">
              <div className="w-11 h-11 flex items-center justify-center bg-red-100 text-red-500 rounded-full mx-auto mb-4">
                <Icon size={20} />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}