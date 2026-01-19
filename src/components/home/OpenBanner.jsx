export default function OpenBanner() {
  return (
    <section className="bg-[#F6F1EB] py-32">
      <div className="max-w-[1240px] mx-auto px-6">

        {/* Banner */}
        <div className="relative h-[420px] rounded-[40px] overflow-hidden">

          {/* Background image */}
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            alt="Food background"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60" />

          {/* CONTENT – CENTERED */}
          <div className="relative z-10 h-full flex items-center">
            <div className="px-16 max-w-[680px]">

              <h2 className="text-white text-[48px] font-bold leading-tight mb-6">
                we are open from
                <br />
                <span className="font-semibold">Monday–Sunday</span>
              </h2>

              <p className="text-white/90 mb-2">
                Launch : Mon–Sun : 11:00am – 02:00pm
              </p>
              <p className="text-white/90 mb-10">
                Dinner : Sunday : 04:00pm – 09:00pm
              </p>

              <div className="flex gap-6">
                <button className="bg-primary hover:bg-orange-600 text-white px-10 py-4 rounded-full text-sm font-medium transition">
                  Order now
                </button>
                <button className="bg-white text-[#3B220E] px-10 py-4 rounded-full text-sm font-medium">
                  Reservation
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
