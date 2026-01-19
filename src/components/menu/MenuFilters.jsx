export default function MenuFilters() {
  const filters = ["All catagory", "Dinner", "Lunch", "Dessert", "Drink"];

  return (
    <div className="max-w-[1240px] mx-auto px-6 mb-20">
      <div className="flex justify-center gap-6 flex-wrap">
        {filters.map((item, i) => (
          <button
            key={i}
            className={`px-8 py-3 rounded-full text-sm font-medium
              ${i === 0
                ? "bg-[#3B220E] text-white"
                : "bg-[#F9F9F9] text-[#3B220E]"
              }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
