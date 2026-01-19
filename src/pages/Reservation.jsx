import { useState } from "react";
import { FiX } from "react-icons/fi";

export default function Reservation() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [people, setPeople] = useState("");

  const [open, setOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [cancelMode, setCancelMode] = useState(false);

  // form fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);

  const canProceed = date && time && people;
  const canConfirm = firstName && lastName && phone && email && agree;

  const resetAll = () => {
    setOpen(false);
    setConfirmed(false);
    setCancelMode(false);
    setFirstName("");
    setLastName("");
    setPhone("");
    setEmail("");
    setAgree(false);
  };

  return (
    <main className="bg-white">
      {/* ================= MAIN BOOKING ================= */}
      <section className="max-w-[1240px] mx-auto px-6 py-24 grid lg:grid-cols-2 gap-24 items-center">
        {/* IMAGE */}
        <div className="relative flex justify-center">
          <div className="w-[520px] h-[520px] rounded-full bg-[#FAFAFA] flex items-center justify-center">
            <div className="w-[380px] h-[380px] rounded-full bg-white flex items-center justify-center shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de"
                alt="Restaurant"
                className="w-[280px] h-[280px] rounded-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* FORM */}
        <div>
          <h1 className="text-5xl font-serif text-[#3A2A1A] mb-12">
            Book a table
          </h1>

          <div className="space-y-6 max-w-md">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
            />

            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
            />

            <select
              value={people}
              onChange={(e) => setPeople(e.target.value)}
              className="w-full bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
            >
              <option value="">Party size</option>
              <option>1 person</option>
              <option>2 people</option>
              <option>4 people</option>
              <option>6 people</option>
              <option>8 people</option>
            </select>

            <button
              disabled={!canProceed}
              onClick={() => setOpen(true)}
              className={`mt-6 w-full py-4 rounded-2xl text-lg font-medium ${
                canProceed
                  ? "bg-orange-500 text-white"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              Book now
            </button>
          </div>
        </div>
      </section>

      {/* ================= MODAL ================= */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4">
          <div className="bg-white max-w-[900px] w-full rounded-2xl relative p-10 max-h-[90vh] overflow-y-auto">

            {/* CLOSE */}
            <button
              onClick={resetAll}
              className="absolute -top-5 left-1/2 -translate-x-1/2 bg-white w-12 h-12 rounded-full shadow flex items-center justify-center"
            >
              <FiX />
            </button>

            {/* ================= CANCEL CONFIRM ================= */}
            {cancelMode ? (
              <>
                <div className="bg-orange-500 text-white rounded-xl p-8 mb-10">
                  <h2 className="text-2xl font-semibold mb-2">
                    Are you sure you want to cancel the reservation?
                  </h2>
                  <p className="text-sm">Booking ID : #123456</p>
                </div>

                <div className="flex items-center gap-6 mb-10">
                  <img
                    src="https://images.unsplash.com/photo-1559339352-11d035aa65de"
                    className="w-28 h-28 rounded-full object-cover"
                    alt=""
                  />
                  <div>
                    <h3 className="font-semibold mb-2">Reservation detail</h3>
                    <p className="text-sm text-gray-600">{date}</p>
                    <p className="text-sm text-gray-600">{time}</p>
                    <p className="text-sm text-gray-600">{people}</p>
                  </div>
                </div>

                <button
                  onClick={resetAll}
                  className="ml-auto block bg-red-500 text-white px-10 py-4 rounded-2xl text-lg font-medium"
                >
                  Cancel reservation
                </button>
              </>
            ) : confirmed ? (
              <>
                {/* ================= CONFIRMED ================= */}
                <div className="bg-green-500 text-white rounded-xl p-6 mb-10">
                  <h2 className="text-xl font-semibold mb-2">
                    Reservation has been confirmed
                  </h2>
                  <p className="text-sm">
                    The confirmation result has been sent to your email
                  </p>
                  <p className="text-sm mt-1">Booking ID : #123456</p>
                </div>

                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-6">
                    <img
                      src="https://images.unsplash.com/photo-1559339352-11d035aa65de"
                      className="w-28 h-28 rounded-full object-cover"
                      alt=""
                    />
                    <div>
                      <h3 className="font-semibold">Reservation detail</h3>
                      <p className="text-sm text-gray-600">{date}</p>
                      <p className="text-sm text-gray-600">{time}</p>
                      <p className="text-sm text-gray-600">{people}</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setConfirmed(false)}
                      className="px-6 py-3 rounded-xl bg-blue-100 text-blue-600 font-medium"
                    >
                      Modify
                    </button>
                    <button
                      onClick={() => setCancelMode(true)}
                      className="px-6 py-3 rounded-xl bg-red-100 text-red-600 font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* ================= CONFIRM FORM ================= */}
                <div className="text-center mb-8">
                  <img
                    src="https://images.unsplash.com/photo-1559339352-11d035aa65de"
                    className="w-32 h-32 rounded-full mx-auto object-cover mb-4"
                    alt=""
                  />
                  <h3 className="font-semibold">Reservation detail</h3>
                  <div className="flex justify-center gap-6 text-sm text-gray-600 mt-2">
                    <span>{date}</span>
                    <span>{time}</span>
                    <span>{people}</span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-10">
                  <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className="bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
                  />
                  <input
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name"
                    className="bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
                  />

                  <div className="bg-[#FAFAFA] rounded-xl px-5 py-4 flex gap-3">
                    <span>🇩🇪</span>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone number"
                      className="bg-transparent outline-none w-full"
                    />
                  </div>

                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
                  />
                </div>

                <label className="flex items-center gap-3 mb-10 text-sm">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e) => setAgree(e.target.checked)}
                  />
                  I agree with what is stated above
                </label>

                <button
                  disabled={!canConfirm}
                  onClick={() => setConfirmed(true)}
                  className={`w-full py-4 rounded-2xl text-lg font-medium ${
                    canConfirm
                      ? "bg-orange-500 text-white"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  Confirm reservation
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
