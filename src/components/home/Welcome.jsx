import welcomeImage from "../../assets/welcome/welcome-image.png";

export default function Welcome() {
  return (
    <section className="bg-greenBg relative overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-6 py-32 grid grid-cols-1 md:grid-cols-2 items-center gap-24">

        {/* LEFT — image with radial glow */}
        <div className="relative flex justify-center md:justify-start">
          
          {/* radial glow */}
          <div className="absolute w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,_rgba(255,255,255,0.35)_0%,_rgba(69,200,112,0.0)_70%)]" />

          {/* food image */}
          <img
            src={welcomeImage}
            alt="Fresh salad"
            className="relative z-10 w-[420px]"
          />
        </div>

        {/* RIGHT — content */}
        <div>
          <h2 className="text-[48px] leading-[1.2] font-bold text-darkText mb-6">
            Welcome to <br />
            <span className="text-primary">delizioso</span>
          </h2>

          <p className="text-darkText/80 text-base leading-7 max-w-md mb-12">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Facilisis ultricies at eleifend proin. Congue nibh nulla
            malesuada ultricies nec quam.
          </p>

          <button className="bg-primary hover:bg-orange-600 text-white px-10 py-3.5 rounded-full text-sm font-medium transition">
            See our menu
          </button>
        </div>

      </div>
    </section>
  );
}
