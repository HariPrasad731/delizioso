import heroImage from "../../assets/hero/hero-image.png";

export default function Hero() {
  return (
    <section className="relative">
      <div className="max-w-[1240px] mx-auto px-6 pt-20 pb-28 grid grid-cols-1 md:grid-cols-2 items-center">

        {/* Left content */}
        <div>
          <span className="inline-block mb-6 px-5 py-1.5 text-sm rounded-full bg-orange-100 text-primary font-medium">
            Restaurant
          </span>

          <h1 className="text-[56px] leading-[1.1] font-bold text-[#1E1E1E] mb-6">
            Italian <br /> Cuisine
          </h1>

          <p className="text-[#6B7280] text-base leading-7 max-w-md mb-10">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sodales senectus dictum arcu sit tristique donec.
          </p>

          <div className="flex items-center gap-5">
            <button className="bg-primary text-white px-7 py-3 rounded-full text-sm font-medium">
              Order now
            </button>
            <button className="bg-[#22C55E] text-white px-7 py-3 rounded-full text-sm font-medium">
              Reservation
            </button>
          </div>
        </div>

        {/* Right image */}
        <div className="flex justify-end">
          <img
            src={heroImage}
            alt="Italian Cuisine"
            className="w-[520px] max-w-full"
          />
        </div>

      </div>
    </section>
  );
}
