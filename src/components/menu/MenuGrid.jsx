const items = [
  { name: "Spaghetti", img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0" },
  { name: "Gnocchi", img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b" },
  { name: "Rovioli", img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9" },
  { name: "Penne Alla Vodak", img: "https://images.unsplash.com/photo-1525755662778-989d0524087e" },
  { name: "Risoto", img: "https://sabores-new.s3.amazonaws.com/public/2024/11/risoto-de-frango-1024x494.jpg" },
  { name: "Splitza Signature", img: "https://content.jdmagicbox.com/v2/comp/hyderabad/r7/040pxx40.xx40.220406162109.l8r7/catalogue/monster-pizza-kompally-rangareddy-pizza-delivery-services-o119v54z5n.jpg" }
];

export default function MenuGrid() {
  return (
    <section className="max-w-[1240px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
      {items.map((item, i) => (
        <div key={i} className="bg-[#FAFAFA] rounded-[32px] p-10 text-center">

          <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden bg-white shadow">
            <img src={item.img} className="w-full h-full object-cover" />
          </div>

          <h3 className="text-lg font-semibold mb-2">{item.name}</h3>

          <div className="flex justify-center gap-1 mb-4 text-orange-400">
            ★ ★ ★ ★ ★
          </div>

          <p className="text-sm text-gray-500 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <div className="flex justify-between items-center">
            <span className="font-semibold text-lg">$12.05</span>
            <button className="bg-primary text-white px-6 py-2 rounded-full text-sm">
              Order now
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
