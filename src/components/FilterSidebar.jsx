import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { X } from "lucide-react";

const FilterSidebar = ({
  search,
  setSearch,
  category,
  setCategory,
  brand,
  setBrand,
  priceRange,
  setPriceRange,
  allProducts,
}) => {
  const Categories = allProducts.map((p) => p.category);
  const UniqueCategory = ["All", ...new Set(Categories)];

  const Brands = allProducts.map((p) => p.brand);
  const UniqueBrand = ["All", ...new Set(Brands)];

  const handleCategoryClick = (cat) => setCategory(cat);
  const handleBrandChange = (value) => setBrand(value);
  const handlePriceChange = (value) => setPriceRange(value);

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setBrand("All");
    setPriceRange([0, 999999]);
  };

  return (
    <div className="card-elevated sticky top-24 p-6 h-fit max-h-[calc(100vh-7rem)]">
      <ScrollArea className="h-full pr-3">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-foreground">Filters</h2>
            {(search || category !== "All" || brand !== "All" || priceRange[0] > 0 || priceRange[1] < 999999) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                className="h-auto p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>

          <Separator />

          {/* Search */}
          <div>
            <h3 className="text-sm font-medium mb-3">Search</h3>
            <Input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full"
            />
          </div>

          <Separator />

          {/* Category */}
          <div>
            <h3 className="text-sm font-medium mb-3">Category</h3>
            <div className="space-y-2">
              {UniqueCategory.map((item, index) => (
                <label
                  key={index}
                  className={`flex items-center gap-2.5 cursor-pointer text-sm transition-smooth ${
                    category === item
                      ? "text-accent font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <input
                    type="radio"
                    name="category"
                    checked={category === item}
                    onChange={() => handleCategoryClick(item)}
                    className="accent-accent"
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>

          <Separator />

          {/* Brand */}
          <div>
            <h3 className="text-sm font-medium mb-3">Brand</h3>
            <Select value={brand} onValueChange={handleBrandChange}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select Brand" />
              </SelectTrigger>
              <SelectContent>
                {UniqueBrand.map((item, index) => (
                  <SelectItem key={index} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Price Range */}
          <div>
            <h3 className="text-sm font-medium mb-3">Price Range</h3>
            <p className="text-sm font-medium text-foreground mb-4">
              ₹{priceRange[0].toLocaleString()} - ₹{priceRange[1].toLocaleString()}
            </p>
            <Slider
              min={0}
              max={999999}
              step={1000}
              value={priceRange}
              onValueChange={handlePriceChange}
              className="mb-3"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>₹0</span>
              <span>₹999,999</span>
            </div>
          </div>

          <Separator />

          {/* Reset Button */}
          <Button
            onClick={resetFilters}
            variant="outline"
            className="w-full"
          >
            Reset all filters
          </Button>
        </div>
      </ScrollArea>
    </div>
  );
};

export default FilterSidebar;
