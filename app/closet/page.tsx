"use client";

import { useState } from "react";
import { useClosetStore } from "@/lib/store";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ClothPopup } from "@/components/cloth-popup";
import {
  Search,
  Plus,
  User,
  Heart,
  MoreVertical,
  Filter,
  Camera,
} from "lucide-react";
import { cn } from "@/lib/utils";
import filter from "@/public/filter.png";
import camera from "@/public/camera.png";
import brush from "@/public/brush.png";
import jacket from "@/public/jacket.png";

const filterOptions = [
  { id: "all", label: "All", count: 9 },
  { id: "itmes", label: "Items", count: 9 },
  { id: "weather", label: "Weather", count: 9 },
  { id: "events", label: "Events", count: 9 },
  { id: "suggested", label: "AI Suggested", count: 9 },
];

interface FilterChipProps {
  label: string;
  count?: number;
  isActive: boolean;
  onClick: () => void;
}

function FilterChip({ label, count, isActive, onClick }: FilterChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium text-black transition-all duration-200 flex items-center gap-1",
        isActive
          ? "bg-[#00c7ff] text-black shadow-md"
          : "bg-gray-300 text-black hover:bg-gray-200"
      )}
    >
      {label}
      {count && (
        <span className="bg-white/40 px-1 sm:px-1.5 py-0.5 rounded-full text-black text-xs">
          {count}
        </span>
      )}
    </button>
  );
}

interface ClosetItemCardProps {
  id: string;
  name: string;
  image: string;
  tags: string[];
  category: string;
  liked?: boolean;
  onLike?: (id: string) => void;
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
}

function ClosetItemCard({
  id,
  name,
  image,
  tags,
  category,
  liked = false,
  onLike,
  onView,
  onEdit,
}: ClosetItemCardProps) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <Card className="group relative overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer border-0">
      <CardContent className="p-0">
        <div className="relative p-3 sm:p-4" onClick={() => onView?.(id)}>
          <img
            src={jacket.src}
            alt={name}
            className="w-full h-full rounded-2xl object-cover"
          />
        </div>
        <div className="p-3 sm:p-4">
          <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2">
            {name}
          </h3>
          <div className="flex flex-wrap gap-1 mb-2">
            <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-blue-100 text-blue-700 text-xs rounded-full capitalize">
              {category}
            </span>
            {tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-gray-200 text-black font-semibold text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ClosetPage() {
  const { items, toggleLike } = useClosetStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const mockItems = Array.from({ length: 9 }, (_, index) => ({
    id: `jacket-${index}`,
    name: "Brown Jacket",
    image: jacket.src,
    category: "jacket",
    tags: ["Top", "Jacket", "Brown"],
    liked: false,
  }));

  const filteredItems = mockItems.filter((item) => {
    if (
      searchQuery &&
      !item.name.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const handleFilterChange = (filterId: string) => {
    setActiveFilter(filterId);
  };

  const handleViewItem = (itemId: string) => {
    setSelectedItem(itemId);
  };

  const handleEditItem = (itemId: string) => {
    console.log("Edit item:", itemId);
  };

  const selectedItemData = selectedItem
    ? mockItems.find((item) => item.id === selectedItem)
    : null;

  return (
    <div className="min-h-screen p-5 bg-gray-50">
      <Navigation />

      <main className="max-w-[1000px] mx-auto pl-0 lg:pl-20 px-4 xl:px-0 py-6 sm:py-8">
        <div className="mb-6 sm:mb-8">
          <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4 sm:gap-0">
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-black">
              Welcome to your Closet
            </h1>

            <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <div className="relative flex-grow sm:flex-grow-0 sm:w-64 md:w-80">
                <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Try Outfits"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 sm:pl-12 h-10 sm:h-12 bg-white border-gray-200 rounded-xl text-sm sm:text-base"
                />
              </div>
              <img
                src={filter.src}
                alt="Filter"
                className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 text-gray-400"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-4 flex-wrap sm:flex-nowrap">
            <Button className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm sm:text-base">
              <img
                src={camera.src}
                alt="Plus"
                className="h-4 w-4 sm:h-5 sm:w-5 mr-2"
              />
              Add New Item
            </Button>
            <Button
              variant="outline"
              className="w-full sm:w-auto bg-black text-white rounded-lg hover:bg-gray-800 hover:text-white text-sm sm:text-base"
            >
              <img
                src={brush.src}
                alt="Plus"
                className="h-4 w-4 sm:h-5 sm:w-5 mr-2"
              />
              Create Your Avatar
            </Button>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-3">
            {filterOptions.map((filter) => (
              <FilterChip
                key={filter.id}
                label={filter.label}
                count={filter.count}
                isActive={activeFilter === filter.id}
                onClick={() => handleFilterChange(filter.id)}
              />
            ))}
          </div>
        </div>

        <div className="mb-6 sm:mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredItems.map((item) => (
              <ClosetItemCard
                key={item.id}
                id={item.id}
                name={item.name}
                image={item.image}
                tags={item.tags}
                category={item.category}
                liked={item.liked}
                onLike={toggleLike}
                onView={handleViewItem}
                onEdit={handleEditItem}
              />
            ))}
          </div>
        </div>
      </main>

      {/* Cloth Popup Modal */}
      {selectedItemData && (
        <ClothPopup
          item={selectedItemData as any}
          isOpen={!!selectedItem}
          onClose={() => setSelectedItem(null)}
          onSave={() => {
            console.log("Save item:", selectedItemData.id);
            setSelectedItem(null);
          }}
          onTryOn={() => {
            console.log("Try on item:", selectedItemData.id);
            setSelectedItem(null);
          }}
        />
      )}
    </div>
  );
}
