export default function ReserveTable() {
  return (
    <section className="bg-[#FFF5E9] py-32 overflow-hidden relative">
      <div className="max-w-[1240px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-24">

        {/* LEFT VISUAL */}
        <div className="relative flex justify-center md:justify-start">

          {/* thin outer ring */}
          <div className="absolute w-[620px] h-[620px] rounded-full border border-[#D9CFC7]" />

          {/* thick beige circle */}
          <div className="absolute w-[520px] h-[520px] rounded-full bg-[#F3E2CF]" />

          {/* main big image */}
          <img
            src="https://images.unsplash.com/photo-1528605248644-14dd04022da1"
            alt="Dining table"
            className="relative z-10 w-[420px] h-[420px] rounded-full object-cover"
          />

          {/* top small image */}
          <img
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9"
            alt="Restaurant interior"
            className="absolute top-[-10px] right-[80px] w-[90px] h-[90px] rounded-full object-cover border-[6px] border-[#F3E2CF]"
          />

          {/* bottom small image */}
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
            alt="Table setup"
            className="absolute bottom-[-20px] left-[20px] w-[90px] h-[90px] rounded-full object-cover border-[6px] border-[#F3E2CF]"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h2 className="text-[52px] leading-tight font-bold text-[#3B220E] mb-6">
            Let&apos;s reserve <br />
            <span className="text-primary">a table</span>
          </h2>

          <p className="text-[#3B220E]/70 leading-7 max-w-md mb-12">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Facilisis ultricies at eleifend proin. Congue nibh nulla
            malesuada ultricies nec quam.
          </p>

          <button className="bg-primary hover:bg-orange-600 text-white px-12 py-4 rounded-full text-sm font-medium transition">
            Reservation
          </button>
        </div>

      </div>
    </section>
  );
}
