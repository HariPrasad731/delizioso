import MenuCard from "./MenuCard";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function PopularMenu() {
  const menuItems = [
    {
      title: "Spaghetti",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0",
    },
    {
      title: "Gnocchi",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b",
    },
    {
      title: "Rovioli",
      image: "https://user-images.githubusercontent.com/5337083/29980744-5ddf7764-8f4b-11e7-8181-1c1712e215c4.png",
    },
    {
      title: "Penne Alla Vodak",
      image: "https://images.unsplash.com/photo-1598866594230-a7c12756260f",
    },
    {
      title: "Risoto",
      image: "https://images.unsplash.com/photo-1604909052743-94e838986d24",
    },
    {
      title: "Splitza Signature",
      image: "https://content.jdmagicbox.com/v2/comp/hyderabad/r7/040pxx40.xx40.220406162109.l8r7/catalogue/monster-pizza-kompally-rangareddy-pizza-delivery-services-o119v54z5n.jpg",
    },
  ];

  return (
    <section className="bg-white py-32">
      <div className="max-w-[1240px] mx-auto px-6">

        {/* Heading */}
        <h2 className="text-center text-[48px] font-bold text-[#4A2E12] mb-16">
          Our popular menu
        </h2>

        {/* Categories */}
        <div className="flex justify-center gap-6 mb-20 flex-wrap">
          <button className="bg-[#4A2E12] text-white px-8 py-3 rounded-full text-sm">
            All catagory
          </button>

          {["Dinner", "Lunch", "Dessert", "Drink"].map(item => (
            <button
              key={item}
              className="bg-[#EFE6E2] text-[#4A2E12] px-8 py-3 rounded-full text-sm"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {menuItems.map(item => (
            <MenuCard
              key={item.title}
              image={item.image}
              title={item.title}
            />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-6 mt-20">
          <button className="w-12 h-12 rounded-full bg-[#4A2E12] text-white flex items-center justify-center">
            <FiChevronLeft />
          </button>

          <div className="flex gap-4 items-center">
            <span className="w-4 h-4 rounded bg-primary"></span>
            <span className="w-4 h-4 rounded bg-primary"></span>
            <span className="w-4 h-4 rounded bg-primary"></span>
            <span className="text-gray-400">...</span>
          </div>

          <button className="w-12 h-12 rounded-full bg-[#4A2E12] text-white flex items-center justify-center">
            <FiChevronRight />
          </button>
        </div>

      </div>
    </section>
  );
}
