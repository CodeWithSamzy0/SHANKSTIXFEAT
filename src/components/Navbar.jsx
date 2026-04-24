import { Search, ChevronDown } from "lucide-react";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-12 py-4 bg-white shadow-sm sticky top-0 z-50">
      <h1 className="text-red-600 font-bold text-xl tracking-tight">Shanks Tix.</h1>

      <div className="flex gap-8 text-sm text-gray-700">
        <p className="flex items-center gap-1 cursor-pointer hover:text-red-600 transition-colors">
          Explore Events <span className="text-xs">↗</span>
        </p>
        <p className="flex items-center gap-1 cursor-pointer hover:text-red-600 transition-colors">
          About Us <ChevronDown size={14} />
        </p>
        <p className="cursor-pointer hover:text-red-600 transition-colors">Features</p>
        <p className="cursor-pointer hover:text-red-600 transition-colors">Support</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-9 h-9 flex items-center justify-center border border-red-600 text-red-600 rounded-full cursor-pointer hover:bg-red-50 transition-colors">
          <Search size={16} />
        </div>
        <button className="bg-red-600 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition-colors">
          Get Started
        </button>
      </div>
    </div>
  );
}