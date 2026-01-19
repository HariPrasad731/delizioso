import MenuFilters from "../components/menu/MenuFilters";
import MenuGrid from "../components/menu/MenuGrid";
import Pagination from "../components/menu/Pagination";

export default function Menu() {
  return (
    <main className="bg-white">

      {/* TITLE */}
      <section className="pt-36 pb-20 text-center">
        <h1 className="text-[48px] font-bold text-[#3B220E]">
          Menu
        </h1>
      </section>

      {/* FILTERS */}
      <MenuFilters />

      {/* ITEMS */}
      <MenuGrid />

      {/* PAGINATION */}
      <Pagination />

    </main>
  );
}
