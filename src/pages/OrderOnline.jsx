import { FiPlus, FiMinus, FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const products = [
  { name: "Spaghetti", price: 12.05, img: "https://www.inspiredtaste.net/wp-content/uploads/2019/03/Spaghetti-with-Meat-Sauce-Recipe-1-1200.jpg" },
  { name: "Linguine", price: 12.05, img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b" },
  { name: "Capellini", price: 12.05, img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9" },
  { name: "Fettuccine", price: 12.05, img: "https://images.unsplash.com/photo-1608756687911-aa1599ab3bd9" },
  { name: "Bucatini", price: 12.05, img: "https://www.allrecipes.com/thmb/6l5hB2_lEuyvGO70vX6yLF4pkCU=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/274411-BucatiniCacioePepe-ddmfs-3x4-8224-97ca529992254e578bdb742c85aba0f5.jpg" },
  { name: "Tortellini", price: 12.05, img: "https://recipe-graphics.grocerywebsite.com/0_GraphicsRecipes/5426_4k.jpg" },
  { name: "Fusilli", price: 12.05, img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b" },
  { name: "Farfalle", price: 12.05, img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9" },
  { name: "Penne Alla Vodka", price: 12.05, img: "https://images.unsplash.com/photo-1608756687911-aa1599ab3bd9" },
];

export default function OrderOnline() {
  const navigate = useNavigate();
  const { cartItems, addToCart, updateQty, removeFromCart } = useCart();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <main className="bg-white">

      {/* ===== TITLE ===== */}
      <section className="max-w-[1240px] mx-auto px-6 pt-24 pb-12 text-center">
        <h1 className="text-5xl font-serif text-[#3A2A1A]">Menu</h1>
      </section>

      {/* ===== CATEGORY PILLS ===== */}
      <section className="max-w-[1240px] mx-auto px-6 pb-12 flex gap-4 justify-center flex-wrap">
        {["All catagory", "Dinner", "Lunch", "Dessert", "Drink"].map((item, i) => (
          <button
            key={i}
            className={`px-6 py-2 rounded-full text-sm font-medium ${
              item === "Dinner"
                ? "bg-black text-white"
                : "bg-[#F8F8F8] text-[#6B5E53]"
            }`}
          >
            {item}
          </button>
        ))}
      </section>

      {/* ===== CONTENT ===== */}
      <section className="max-w-[1240px] mx-auto px-6 pb-24 grid lg:grid-cols-[1fr_320px] gap-12">

        {/* ===== LEFT MENU ===== */}
        <div>
          <h3 className="font-semibold text-[#3A2A1A] mb-6 border-b-2 border-primary inline-block">
            PASTA
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {products.map((item, i) => (
              <div
                key={i}
                className={`rounded-2xl p-6 text-center ${
                  i === 0 ? "bg-primary text-white" : "bg-[#FAFAFA]"
                }`}
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-28 h-28 mx-auto rounded-full object-cover mb-4"
                />
                <h4 className="font-semibold mb-2">{item.name}</h4>
                <p className="text-xs opacity-70 mb-3">
                  Lorem ipsum dolor sit amet, consectetur.
                </p>

                <div className="flex items-center justify-between mt-4">
                  <span className="font-semibold">${item.price}</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-orange-500 text-white px-4 py-1.5 rounded-full text-xs"
                  >
                    Order now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <h3 className="font-semibold text-[#3A2A1A] mb-6 border-b-2 border-primary inline-block">
            PIZZA
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 9).map((item, i) => (
              <div key={i} className="bg-[#FAFAFA] rounded-2xl p-6 text-center">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-28 h-28 mx-auto rounded-full object-cover mb-4"
                />
                <h4 className="font-semibold mb-2">{item.name}</h4>
                <p className="text-xs opacity-70 mb-3">
                  Lorem ipsum dolor sit amet, consectetur.
                </p>

                <div className="flex items-center justify-between mt-4">
                  <span className="font-semibold">${item.price}</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-orange-500 text-white px-4 py-1.5 rounded-full text-xs"
                  >
                    Order now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== ORDER LIST ===== */}
        <aside className="bg-white shadow-xl rounded-2xl p-6 sticky top-28 h-fit">
          <h4 className="bg-[#6B4EFF] text-white text-center py-3 rounded-xl mb-6 font-medium">
            Order list
          </h4>

          {cartItems.length === 0 && (
            <p className="text-sm text-center text-gray-500">
              Your cart is empty
            </p>
          )}

          {cartItems.map((item, i) => (
            <div key={i} className="flex justify-between items-center mb-4">
              <div>
                <p className="font-medium">{item.name}</p>
                <div className="flex items-center gap-2 mt-1 text-sm">
                  <FiMinus
                    className="cursor-pointer"
                    onClick={() => updateQty(item.name, item.qty - 1)}
                  />
                  <span>{item.qty}</span>
                  <FiPlus
                    className="cursor-pointer"
                    onClick={() => updateQty(item.name, item.qty + 1)}
                  />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-orange-500 font-semibold">
                  ${(item.price * item.qty).toFixed(2)}
                </span>
                <FiTrash2
                  className="text-red-400 cursor-pointer"
                  onClick={() => removeFromCart(item.name)}
                />
              </div>
            </div>
          ))}

          {cartItems.length > 0 && (
            <>
              <div className="mt-6 text-sm space-y-2">
                <div className="flex justify-between font-semibold text-orange-500">
                  <span>Total</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="mt-6 w-full bg-green-500 text-white py-3 rounded-xl font-medium"
              >
                Checkout
              </button>
            </>
          )}
        </aside>
      </section>
    </main>
  );
}
