import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Pagination() {
  return (
    <div className="flex justify-center items-center gap-4 mt-20 mb-32">
      <button className="w-10 h-10 rounded-full bg-[#3B220E] text-white">
        <FiChevronLeft />
      </button>

      {[1, 2, 3].map(n => (
        <button
          key={n}
          className={`w-10 h-10 rounded-full ${
            n === 1 ? "bg-primary text-white" : "bg-[#F9F9F9]"
          }`}
        >
          {n}
        </button>
      ))}

      <button className="w-10 h-10 rounded-full bg-[#3B220E] text-white">
        <FiChevronRight />
      </button>
    </div>
  );
}
