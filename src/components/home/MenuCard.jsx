import { FaStar } from "react-icons/fa";

export default function MenuCard({ image, title }) {
  return (
    <div className="bg-[#E7DFDC] rounded-[40px] p-8 flex flex-col items-center text-center">

      {/* Image */}
      <div className="w-44 h-44 rounded-full bg-white shadow-lg flex items-center justify-center mb-6">
        <img
          src={image}
          alt={title}
          className="w-36 h-36 object-cover rounded-full"
        />
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-[#2A1A0C] mb-3">
        {title}
      </h3>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-4">
        {[1, 2, 3, 4].map(i => (
          <FaStar key={i} className="text-orange-500 text-sm" />
        ))}
        <FaStar className="text-white text-sm" />
      </div>

      {/* Description */}
      <p className="text-sm text-[#2A1A0C]/70 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Egestas consequat mi eget auctor aliquam, diam.
      </p>

      {/* Price & Button */}
      <div className="w-full flex items-center justify-between mt-auto">
        <span className="text-lg font-bold text-black">$12.05</span>
        <button className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-medium">
          Order now
        </button>
      </div>
    </div>
  );
}
