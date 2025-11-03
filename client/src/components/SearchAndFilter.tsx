import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface SearchAndFilterProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  categoryFilter: string;
  onCategoryChange: (value: string) => void;
  onAddClick: () => void;
}

const categories = ["All", "Fitness", "Yoga", "Cricket", "Tennis", "Swimming"];

export function SearchAndFilter({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  onAddClick,
}: SearchAndFilterProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
      <div className="relative flex-1 w-full sm:max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search coaches..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
          data-testid="input-search"
        />
      </div>

      <Select value={categoryFilter} onValueChange={onCategoryChange}>
        <SelectTrigger className="w-full sm:w-[200px]" data-testid="select-filter">
          <SelectValue placeholder="Filter by category" />
        </SelectTrigger>
        <SelectContent>
          {categories.map((category) => (
            <SelectItem
              key={category}
              value={category}
              data-testid={`option-filter-${category}`}
            >
              {category === "All" ? "All Categories" : category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        onClick={onAddClick}
        className="w-full sm:w-auto sm:ml-auto"
        data-testid="button-add-coach"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Coach
      </Button>
    </div>
  );
}
