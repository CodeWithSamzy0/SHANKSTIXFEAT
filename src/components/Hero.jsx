export default function Hero() {
  return (
    <div
      className="h-[480px] relative flex items-center justify-center text-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1492684223066-81342ee5ff30')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/65"></div>

      <div className="relative z-10 px-4">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Turn Every Moment Into
        </h1>

        
        <h2
          className="text-5xl md:text-6xl text-red-500 italic font-bold my-3"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          Unforgettable
        </h2>

        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Memories.
        </h1>

        <p className="mt-5 text-sm text-gray-300 max-w-lg mx-auto leading-relaxed">
          We are on a mission to empower creators and connect people through seamless,
          high energy experiences that resonate long after the light goes down.
        </p>
      </div>
    </div>
  );
}