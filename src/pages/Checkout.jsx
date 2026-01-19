import { FiArrowLeft } from "react-icons/fi";

export default function Checkout() {
  return (
    <main className="bg-white">
      {/* ===== HEADER ===== */}
      <section className="max-w-[900px] mx-auto px-6 pt-24 pb-10 text-center relative">
        {/* Back button */}
        <button className="absolute left-6 top-28 w-10 h-10 rounded-full bg-[#3A2A1A] text-white flex items-center justify-center">
          <FiArrowLeft />
        </button>

        <h1 className="text-5xl font-serif text-[#3A2A1A]">Checkout</h1>
      </section>

      {/* ===== FORM CONTENT ===== */}
      <section className="max-w-[900px] mx-auto px-6 pb-24 space-y-12">

        {/* ===== ORDER DATA ===== */}
        <div>
          <h3 className="font-semibold text-[#3A2A1A] mb-6">Order data</h3>

          <div className="grid md:grid-cols-2 gap-6">
            <input
              placeholder="First name"
              className="bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
            />
            <input
              placeholder="Last name"
              className="bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
            />

            <div className="bg-[#FAFAFA] rounded-xl px-5 py-4 flex items-center gap-3">
              <span className="text-lg">🇩🇪</span>
              <input
                placeholder="Phone number"
                className="bg-transparent outline-none w-full"
              />
            </div>

            <input
              placeholder="Email address"
              className="bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
            />

            <textarea
              placeholder="Note"
              rows="4"
              className="md:col-span-2 bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none resize-none"
            />
          </div>
        </div>

        {/* ===== ORDER TIME ===== */}
        <div>
          <h3 className="font-semibold text-[#3A2A1A] mb-4">Order time</h3>

          <div className="flex items-center gap-10">
            <label className="flex items-center gap-2">
              <input type="radio" defaultChecked className="accent-green-500" />
              <span>Order now</span>
            </label>

            <label className="flex items-center gap-2">
              <input type="radio" className="accent-green-500" />
              <span>Order later</span>
            </label>
          </div>
        </div>

        {/* ===== ORDER METHOD ===== */}
        <div>
          <h3 className="font-semibold text-[#3A2A1A] mb-4">Order method</h3>

          <div className="flex items-center gap-10">
            <label className="flex items-center gap-2">
              <input type="radio" defaultChecked className="accent-green-500" />
              <span>Delivery</span>
            </label>

            <label className="flex items-center gap-2">
              <input type="radio" className="accent-green-500" />
              <span>Take a way</span>
            </label>
          </div>
        </div>

        {/* ===== PAYMENT METHOD ===== */}
        <div>
          <h3 className="font-semibold text-[#3A2A1A] mb-6">Payment method</h3>

          <div className="space-y-4">
            {["Cash On Delivery", "BCA Virtual Account", "Credit Card"].map(
              (item, i) => (
                <label
                  key={i}
                  className="flex items-center gap-4 bg-[#FAFAFA] rounded-xl px-5 py-4 cursor-pointer"
                >
                  <input
                    type="radio"
                    defaultChecked={i === 0}
                    className="accent-green-500"
                  />
                  <span>{item}</span>
                </label>
              )
            )}
          </div>
        </div>

        {/* ===== SHIPPING ADDRESS ===== */}
        <div>
          <h3 className="font-semibold text-[#3A2A1A] mb-6">
            Shipping address
          </h3>

          <div className="flex gap-4 mb-4">
            <input
              placeholder="Please type your address"
              className="flex-1 bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
            />
            <button className="bg-blue-500 text-white px-8 rounded-xl font-medium">
              Search
            </button>
          </div>

          <button className="text-red-500 text-sm flex items-center gap-2 mb-6">
            📍 Use your current location
          </button>

          {/* ===== MAP (REAL IMAGE) ===== */}
          <div className="relative rounded-2xl h-[320px] overflow-hidden">
            {/* MAP IMAGE */}
            <img
              src="https://media.wired.com/photos/59269cd37034dc5f91bec0f1/3:2/w_2560%2Cc_limit/GoogleMapTA.jpg"
              alt="Map"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* LOCATION CARD */}
            <div className="absolute bottom-6 left-6 bg-white rounded-xl shadow-lg p-4 flex gap-4 items-center max-w-sm">
              <img
                src="https://images.unsplash.com/photo-1560185127-6ed189bf02f4"
                alt="Location"
                className="w-20 h-20 rounded-lg object-cover"
              />

              <div>
                <p className="font-semibold text-sm">Highbridge House</p>
                <p className="text-xs text-gray-500">
                  1131 Ogden Ave, Bronx, NY 10452
                </p>
                <button className="mt-2 bg-red-500 text-white text-xs px-4 py-2 rounded-lg">
                  Confirmation
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ===== SUBMIT ===== */}
        <button className="w-full bg-orange-500 text-white py-4 rounded-2xl text-lg font-medium">
          Order now
        </button>
      </section>
    </main>
  );
}
