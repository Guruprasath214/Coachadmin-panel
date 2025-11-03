import { useState } from "react";
import { SearchAndFilter } from "../SearchAndFilter";

export default function SearchAndFilterExample() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  return (
    <SearchAndFilter
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      categoryFilter={categoryFilter}
      onCategoryChange={setCategoryFilter}
      onAddClick={() => console.log("Add clicked")}
    />
  );
}
