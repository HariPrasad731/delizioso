export default function Testimonials() {
  return (
    <section className="bg-[#F4EFEA] py-32 relative overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-6 text-center relative">

        {/* Title */}
        <h2 className="text-[48px] font-bold text-[#3B220E] mb-24">
          Our customers say
        </h2>

        {/* Floating decorative circles */}
        <span className="absolute top-10 left-20 w-16 h-16 rounded-full bg-[#D9F5D3]" />
        <span className="absolute top-44 left-72 w-6 h-6 rounded-full bg-[#7CC7F0]" />
        <span className="absolute top-32 right-64 w-16 h-16 rounded-full bg-[#F39C9C]" />
        <span className="absolute top-24 right-32 w-8 h-8 rounded-full bg-[#E0E0E0]" />
        <span className="absolute bottom-44 left-28 w-10 h-10 rounded-full bg-[#FF8A00]" />
        <span className="absolute bottom-36 right-28 w-12 h-12 rounded-full bg-[#D0D0D0]" />

        {/* Main avatar placeholder */}
        <div className="flex justify-center mb-10">
          <div className="w-[160px] h-[160px] rounded-full bg-[#CFCFCF]" />
        </div>

        {/* Name */}
        <h4 className="text-xl font-semibold text-[#3B220E]">
          Starla Virgoun
        </h4>

        {/* Role */}
        <p className="text-sm text-[#7C6A5A] mt-2 mb-12">
          Financial advisor
        </p>

        {/* Quote */}
        <div className="relative max-w-xl mx-auto mb-24">
          <span className="absolute -left-14 top-0 text-[40px] text-[#3B220E]">
            “
          </span>

          <p className="text-[#3B220E]/80 leading-7">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Facilisis ultricies at eleifend proin. Congue nibh
            nulla malesuada ultricies nec quam
          </p>

          <span className="absolute -right-14 bottom-0 text-[40px] text-[#3B220E]">
            ”
          </span>
        </div>

        {/* Bottom pagination — CLEAR U SHAPE */}
        <div className="relative flex justify-center items-center gap-10">

          {/* far left — smallest & highest */}
          <div className="w-6 h-6 rounded-full bg-[#CFCFCF] transform -translate-y-10" />

          {/* left — medium & raised */}
          <div className="w-9 h-9 rounded-full bg-[#CFCFCF] transform -translate-y-5" />

          {/* center — largest & lowest */}
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-[#FF8A00] flex items-center justify-center">
              <div className="w-14 h-14 rounded-full bg-[#CFCFCF]" />
            </div>
          </div>

          {/* right — medium & raised */}
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"
            alt="Customer"
            className="w-9 h-9 rounded-full object-cover transform -translate-y-5"
          />

          {/* far right — smallest & highest */}
          <div className="w-6 h-6 rounded-full bg-[#CFCFCF] transform -translate-y-10" />

        </div>

      </div>
    </section>
  );
}
