"use client";

import { useEffect } from "react";
import { ASSETS } from "@/assets/manifest";
import type { OutfitItem } from "@/lib/store";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { X, Heart, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

interface ClothPopupProps {
  item: OutfitItem;
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  onTryOn: () => void;
}

interface CategoryChipProps {
  label: string;
  isActive?: boolean;
}

function CategoryChip({ label, isActive = false }: CategoryChipProps) {
  return (
    <span
      className={cn(
        "px-3 py-1 rounded-full text-sm font-medium",
        isActive ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600"
      )}
    >
      {label}
    </span>
  );
}

interface TagChipProps {
  label: string;
  color?: "blue" | "green" | "purple" | "orange";
}

function TagChip({ label, color = "blue" }: TagChipProps) {
  const colorClasses = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    purple: "bg-purple-100 text-purple-700",
    orange: "bg-orange-100 text-orange-700",
  };

  return (
    <span
      className={cn(
        "px-2 py-1 rounded-full text-xs font-medium",
        colorClasses[color]
      )}
    >
      {label}
    </span>
  );
}

export function ClothPopup({
  item,
  isOpen,
  onClose,
  onSave,
  onTryOn,
}: ClothPopupProps) {
  // Handle keyboard events
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      // Prevent body scroll
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const categories = ["Tops", "Bottoms", "Shoes"];
  const currentCategory =
    item.category.charAt(0).toUpperCase() + item.category.slice(1);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto bg-white rounded-2xl shadow-2xl p-0 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <DialogHeader className="p-6 pb-0 flex-shrink-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-semibold text-gray-900">
              Item Details
            </DialogTitle>
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        </DialogHeader>

        {/* Content */}
        <div className="px-6 pb-6 overflow-y-auto flex-1">
          {/* Item Image with Hotspots */}
          <div className="relative mb-6">
            <div className="aspect-square rounded-xl overflow-hidden bg-gray-100">
              <img
                src={item.image || ASSETS.image12 || "/placeholder.svg"}
                alt={item.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = "/clothing-detail-view.png";
                }}
              />
              {/* Sample hotspots - these would be dynamic based on item data */}
              <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-cyan-500 rounded-full border-2 border-white shadow-lg">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  Burnt Neck
                </div>
              </div>
              <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-cyan-500 rounded-full border-2 border-white shadow-lg">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  Charcoal Grey
                </div>
              </div>
            </div>
          </div>

          {/* Category Selection */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">Category</h3>
            <div className="flex gap-2">
              {categories.map((category) => (
                <CategoryChip
                  key={category}
                  label={category}
                  isActive={category === currentCategory}
                />
              ))}
            </div>
          </div>

          {/* AI Tags */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-900 mb-3">
              AI Suggested
            </h3>
            <div className="flex flex-wrap gap-2">
              {item.weather?.map((weather) => (
                <TagChip key={weather} label={weather} color="blue" />
              ))}
              {item.events?.map((event) => (
                <TagChip key={event} label={event} color="green" />
              ))}
              {item.colors?.map((color) => (
                <TagChip key={color} label={color} color="purple" />
              ))}
              {item.tags.slice(0, 2).map((tag) => (
                <TagChip key={tag} label={tag} color="orange" />
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-sm text-black font-semibold">Description</h3>
            <p className="text-xs text-gray-600">
              a grey button down shirt that can be weared in party’s or any
              function also can wear casually.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mb-4">
            <Button
              onClick={onSave}
              className="flex-1 bg-gray-900 hover:bg-gray-800 text-white"
            >
              <Heart
                className="h-4 w-4 mr-2"
                fill={item.liked ? "currentColor" : "none"}
              />
              {item.liked ? "Saved to Closet" : "Save Item to Closet"}
            </Button>
            <Button
              onClick={onTryOn}
              className="flex-1 bg-[#00c7ff] hover:bg-cyan-600 text-white"
            >
              <Eye className="h-4 w-4 mr-2" />
              View on 3D Avatar
            </Button>
          </div>

          {/* Additional Info */}
        </div>
      </DialogContent>
    </Dialog>
  );
}
