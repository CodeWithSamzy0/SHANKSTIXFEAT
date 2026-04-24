import { useEffect, useState } from "react";
import { MapPin, Calendar } from "lucide-react";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(
      "https://shankstix-backend.shanksmediaandsoftwarecompany.com/api/events",
    )
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          
          const sorted = [...json.data]
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 3);
          setEvents(sorted);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load events.");
        setLoading(false);
      });
  }, []);

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatPrice = (event) => {
    if (event.isFree) return "Free";
    return `₦${event.minPrice.toLocaleString()}`;
  };

  return (
    <div className="px-6 md:px-12 py-14 bg-white">
     
      <div className="flex justify-between items-start mb-1">
        <h2 className="text-2xl font-bold text-gray-900">
          Discover more events.
        </h2>
        <a href="#" className="text-red-500 text-sm hover:underline mt-1">
          View All Events →
        </a>
      </div>
      <p className="text-red-500 text-sm font-medium mb-8">Trending Now</p>

      
      {loading && (
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-gray-100 rounded-xl overflow-hidden animate-pulse"
            >
              <div className="h-44 bg-gray-200" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
                <div className="h-3 bg-gray-200 rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      )}

     
      {error && <p className="text-center text-gray-400 py-10">{error}</p>}

      
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer border border-gray-100"
            >
             
              <div className="relative">
                <img
                  src={event.imageUrl}
                  alt={event.title}
                  className="h-44 w-full object-cover"
                />
              
                <span className="absolute top-3 left-3 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wide">
                  {event.eventType === "VIRTUAL" ? "Virtual" : "Physical"}
                </span>
              </div>

              
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 leading-snug mb-2 line-clamp-2">
                  {event.title}
                </h3>

                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                  <MapPin size={14} className="text-gray-400 shrink-0" />
                  <span className="truncate">
                    {event.location || event.virtualProvider || "Online"}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                  <Calendar size={14} className="text-gray-400 shrink-0" />
                  <span>{formatDate(event.date)}</span>
                </div>

                <div className="flex items-center justify-between mt-3">
                  <p
                    className={`text-sm font-semibold ${event.isFree ? "text-red-500" : "text-gray-800"}`}
                  >
                    {formatPrice(event)}
                  </p>
                  <p className="text-xs text-gray-400">
                    {event.ticketsSold} sold
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
