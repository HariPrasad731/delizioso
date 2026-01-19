export default function About() {
  return (
    <main className="bg-white">

      {/* ===== OUR RESTAURANT ===== */}
      <section className="max-w-[1240px] mx-auto px-6 py-24 grid md:grid-cols-2 gap-20 items-center">

        {/* Image with PERFECTLY CENTERED rings */}
        <div className="relative flex justify-center items-center">
          {/* OUTER RING */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[520px] h-[520px] rounded-full border border-[#F0F0F0]" />
          </div>

          {/* INNER RING */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[420px] h-[420px] rounded-full bg-[#F9F9F9]" />
          </div>

          {/* IMAGE */}
          <img
            src="https://images.unsplash.com/photo-1551218808-94e220e084d2"
            alt="Chef cooking"
            className="relative w-[320px] h-[320px] rounded-full object-cover z-10"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-5xl font-serif leading-tight mb-6">
            <span className="text-primary">Our</span>{" "}
            <span className="text-[#3A2A1A]">restaurant</span>
          </h2>

          <p className="text-[#6B5E53] leading-7 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>

          <p className="text-[#6B5E53] leading-7">
            Duis aute irure dolor in reprehenderit in voluptate velit esse.
          </p>
        </div>
      </section>

      {/* ===== SECOND IMAGE + TEXT ===== */}
      <section className="max-w-[1240px] mx-auto px-6 py-24 grid md:grid-cols-2 gap-20 items-center">

        {/* Text */}
        <div>
          <p className="text-[#6B5E53] leading-7">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo.
          </p>
        </div>

        {/* Image with PERFECTLY CENTERED rings */}
        <div className="relative flex justify-center items-center">
          {/* OUTER RING */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[520px] h-[520px] rounded-full border border-[#F0F0F0]" />
          </div>

          {/* INNER RING */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[420px] h-[420px] rounded-full bg-[#F9F9F9]" />
          </div>

          {/* IMAGE */}
          <img
            src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
            alt="Food served"
            className="relative w-[320px] h-[320px] rounded-full object-cover z-10"
          />
        </div>
      </section>

      {/* ===== OWNER & EXECUTIVE CHEF ===== */}
      <section className="max-w-[1240px] mx-auto px-6 py-24 grid md:grid-cols-2 gap-20 items-center">

        {/* Image */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1607631568010-a87245c0daf8"
            alt="Owner"
            className="w-[320px] h-[420px] object-cover rounded-xl"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-5xl font-serif leading-tight mb-4">
            <span className="text-primary">Owner &</span>
            <br />
            <span className="text-[#3A2A1A]">Executive Chef</span>
          </h2>

          <h4 className="text-xl font-semibold text-[#3A2A1A] mb-6">
            Ismail Marzuki
          </h4>

          <blockquote className="relative text-[#6B5E53] italic leading-7 pl-8">
            <span className="absolute left-0 top-0 text-4xl text-primary">“</span>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
            <span className="absolute -bottom-4 right-0 text-4xl text-primary">”</span>
          </blockquote>
        </div>
      </section>

    </main>
  );
}
