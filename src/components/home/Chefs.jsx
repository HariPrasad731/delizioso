import ChefCard from "./ChefCard";

export default function Chefs() {
  const chefs = [
    {
      name: "Betran Komar",
      role: "Head chef",
      bg: "bg-[#1B1622]",
      image:
        "https://i.pinimg.com/736x/5f/9c/91/5f9c91fc2df3edb394de5aa2dd51e408.jpg",
    },
    {
      name: "Ferry Sauwi",
      role: "Chef",
      bg: "bg-primary",
      image:
        "https://images.unsplash.com/photo-1607631568010-a87245c0daf8",
    },
    {
      name: "Iswan Dracho",
      role: "Chef",
      bg: "bg-[#9C6B47]",
      image:
        "https://images.squarespace-cdn.com/content/v1/6314a2dcf6b5811cc39fb908/c1ba05fd-fbdb-426e-b6bc-500403ff9d11/chef+pam+main+home.jpg",
    },
  ];

  return (
    <section className="bg-white py-32">
      <div className="max-w-[1240px] mx-auto px-6">

        {/* Heading */}
        <h2 className="text-center text-[48px] font-bold text-[#4A2E12] mb-24">
          Our greatest chef
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 justify-items-center">
          {chefs.map((chef) => (
            <ChefCard key={chef.name} {...chef} />
          ))}
        </div>

        {/* View all */}
        <div className="flex justify-center mt-24">
          <button className="bg-primary hover:bg-orange-600 text-white px-14 py-4 rounded-full text-sm font-medium transition">
            View all
          </button>
        </div>

      </div>
    </section>
  );
}
