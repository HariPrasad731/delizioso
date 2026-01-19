import { NavLink } from "react-router-dom";

export default function Signup() {
  return (
    <main className="relative min-h-screen bg-white overflow-hidden">

      {/* ===== RIGHT ORANGE CIRCLES ===== */}
      <div className="hidden lg:block absolute top-[-180px] right-[-180px] w-[820px] h-[820px] rounded-full bg-orange-400" />

      <div className="hidden lg:flex absolute top-[-120px] right-[-120px] w-[620px] h-[620px] rounded-full bg-white items-center justify-center shadow-lg">
        <img
          src="https://images.unsplash.com/photo-1604909052743-94e838986d24"
          alt="Food"
          className="w-[420px] h-[420px] rounded-full object-cover"
        />
      </div>

      {/* ===== CONTENT ===== */}
      <section className="relative z-10 max-w-[1240px] mx-auto px-6 pt-28 grid lg:grid-cols-2 gap-20">

        {/* ===== LEFT SIGNUP FORM ===== */}
        <div className="max-w-md">

          <h1 className="text-5xl font-serif text-[#3A2A1A] mb-4">
            Sign up
          </h1>

          <p className="text-[#6B5E53] mb-10">
            Don&apos;t have an account?{" "}
            <NavLink to="/login" className="text-blue-600">
              Log in
            </NavLink>
          </p>

          <div className="space-y-6">
            <input
              type="text"
              placeholder="Full name"
              className="w-full bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
            />

            <input
              type="email"
              placeholder="Email address"
              className="w-full bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full bg-[#FAFAFA] rounded-xl px-5 py-4 outline-none"
            />
          </div>

          <div className="flex items-center justify-between mt-6 text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-orange-500" />
              Remember me
            </label>

            <span className="text-[#6B5E53] cursor-pointer">
              Forget Password?
            </span>
          </div>

          <button className="mt-10 w-full bg-orange-500 text-white py-4 rounded-2xl text-lg font-medium">
            Log in
          </button>

          <button className="mt-6 w-full border rounded-2xl py-4 flex items-center justify-center gap-3 text-sm font-medium">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png"
              alt="Google"
              className="w-5 h-5"
            />
            Log in with google
          </button>
        </div>
      </section>
    </main>
  );
}
