export default function Contact() {
  return (
    <main className="bg-white">

      {/* ===== TITLE ===== */}
      <section className="max-w-[1240px] mx-auto px-6 pt-28 pb-16 text-center">
        <h1 className="text-5xl font-serif text-[#3A2A1A] mb-4">
          Contact us
        </h1>
        <p className="text-[#6B5E53] max-w-xl mx-auto">
          We love hearing from our customers. Feel free to share your
          experience or ask any questions you may have.
        </p>
      </section>

      {/* ===== FORM ===== */}
      <section className="max-w-[900px] mx-auto px-6 pb-20">
        <form className="space-y-6">

          <div className="grid md:grid-cols-2 gap-6">
            <input
              placeholder="First name"
              className="bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
            />
            <input
              placeholder="Last name"
              className="bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <input
              placeholder="Email address"
              className="bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
            />
            <input
              placeholder="Subject"
              className="bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
            />
          </div>

          <textarea
            placeholder="Message"
            rows="6"
            className="bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none resize-none"
          />

          <div className="text-center pt-6">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-14 py-4 rounded-xl font-medium">
              Submit
            </button>
          </div>

        </form>
      </section>

      {/* ===== MAP ===== */}
      <section className="relative h-[420px] w-full">
        {/* MAP IMAGE */}
        <img
          src="https://media.wired.com/photos/59269cd37034dc5f91bec0f1/3:2/w_2560%2Cc_limit/GoogleMapTA.jpg"
          alt="Map"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* LOCATION CARD */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-16 bg-white rounded-xl shadow-xl p-5 flex gap-4 items-center">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
            alt="Restaurant"
            className="w-20 h-20 rounded-lg object-cover"
          />

          <div>
            <h4 className="font-semibold text-[#3A2A1A]">
              Delizioso Restaurant
            </h4>
            <p className="text-sm text-gray-500">
              Bronx, NY 10463, Amerika Serikat
            </p>
            <p className="text-xs text-gray-400">
              40.885147, -73.9220459
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
