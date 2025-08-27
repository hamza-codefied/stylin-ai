"use client";

import { useState } from "react";
import { ASSETS } from "@/assets/manifest";
import { Navigation } from "@/components/navigation";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import filter from "@/public/filter.png";
import jacket from "@/public/jacket.png";

interface OutfitThumbnailProps {
  outfit: any;
  isSelected: boolean;
  onClick: () => void;
}

function OutfitThumbnail({
  outfit,
  isSelected,
  onClick,
}: OutfitThumbnailProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full h-20 bg-white rounded-lg overflow-hidden border-2 transition-all duration-200 hover:scale-105",
        isSelected
          ? "border-[#00c7ff] shadow-lg shadow-cyan-500/25"
          : "border-gray-200 hover:border-gray-300"
      )}
    >
      <img
        src={ASSETS.shoe}
        alt={outfit.name}
        className="w-full h-full object-cover"
      />
    </button>
  );
}

interface AvatarDisplayProps {
  currentOutfit: any;
  avatar: string;
}

function AvatarDisplay({ currentOutfit, avatar }: AvatarDisplayProps) {
  return (
    <div
      className="w-full h-full flex items-center justify-center p-4"
      style={{
        backgroundImage: `url(${ASSETS.bg || "/placeholder-bg.jpg"})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Grid Pattern Background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "20px 20px",
        }}
      />

      {/* Avatar */}
      <div className="absolute top-36 right-52 inset-0 flex items-center justify-center">
        <div className="relative">
          <img
            src={ASSETS.image12}
            alt="3D Avatar"
            className="w-60 object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
}

export default function TryOnPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOutfitId, setSelectedOutfitId] = useState<string | null>(null);

  const mockOutfits = [
    { id: "1", name: "Sneakers", image: "/sneakers1.png" },
    { id: "2", name: "Jacket", image: "/jacket.png" },
    { id: "3", name: "Jeans", image: "/jeans.png" },
    { id: "4", name: "Hat", image: "/hat.png" },
    { id: "5", name: "Sneakers 2", image: "/sneakers2.png" },
    { id: "6", name: "Hat 2", image: "/hat2.png" },
    { id: "7", name: "Sneakers 3", image: "/sneakers3.png" },
  ];

  const selectedOutfit = selectedOutfitId
    ? mockOutfits.find((item) => item.id === selectedOutfitId)
    : null;

  const handleOutfitSelect = (outfit: any) => {
    setSelectedOutfitId(outfit.id);
  };

  const [showItem, setShowItem] = useState(0);
  const [sideCards, setSideCards] = useState([
    {
      id: 1,
      name: "none for Now",
      alt: "None For NOw",
      image: jacket,
    },
    {
      id: 2,
      name: "none for Now",
      alt: "None For NOw",
      image: jacket,
    },
    {
      id: 3,
      name: "none for Now",
      alt: "None For NOw",
      image: jacket,
    },
    {
      id: 4,
      name: "none for Now",
      alt: "None For NOw",
      image: jacket,
    },
  ]);

  const [items, setIteams] = useState([
    {
      id: 1,
      details: [
        {
          name: "none",
          image: { jacket },
        },
      ],
    },
    {
      id: 2,
      details: [
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
      ],
    },
    {
      id: 3,
      details: [
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
      ],
    },
    {
      id: 4,
      details: [
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
      ],
    },
    {
      id: 5,
      details: [
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
        {
          name: "none",
          image: { jacket },
        },
      ],
    },
  ]);

  return (
    <div className=" bg-gray-50">
      <Navigation />

      <main className="w-[970px] mx-auto pl-10 py-8">
        <div className="w-full flex items-center justify-between mb-8">
          <h1 className="text-xl font-bold text-black mb-1">Your 3D Avatar</h1>

          <div className="w-xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Try Outfits"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 bg-white border-gray-200 rounded-xl"
            />
          </div>

          <img
            src={filter.src}
            alt="Filter"
            className="h-16 w-15 text-gray-400"
          />
        </div>

        <div className="w-full h-screen bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="grid grid-cols-[90%,10%] h-screen">
            {/* Screen */}
            <div
              className="relative"
              style={{ backgroundImage: `url(${ASSETS.bg})` }}
            >
              {/* full side screen */}
              <div className="flex items-center justify-center h-full">
                {/* Model Panel */}
                <div className="w-full transition-[0.5]">
                  {/* Model */}
                  <div className="h-full w-full flex justify-center items-center z-[2] relative">
                    <img src={ASSETS.image12} alt="" />
                  </div>
                  {/* <img
                    src={flot}
                    alt=""
                    className="absolute bottom-0 w-full z-[1]"
                  /> */}
                </div>
                {/* items panel */}
                <div
                  className={`w-[300px] py-3 bg-black/70 h-full transition-[0.5] ${
                    showItem ? "block" : "hidden"
                  }`}
                >
                  <div className="w-full h-full bg-black/70">
                    <div className="flex flex-col gap-5 items-center py-2 h-screen overflow-y-auto">
                      {items
                        .filter((item) => item.id === showItem)
                        .map((item) => (
                          <div key={item.id} className="space-y-3">
                            {item.details.map((detail, idx) => (
                              <div
                                key={idx}
                                className="w-[100px] h-[100px] rounded-lg overflow-hidden cursor-pointer shrink-0"
                              >
                                <img
                                  src={detail.image.jacket.src}
                                  alt={detail.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ))}
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
                <div className="bg-black/90">
                  <div className="flex flex-col gap-5 items-center py-2 p-4 h-screen overflow-y-auto">
                    {/* loop of Side Cards */}
                    {sideCards.map((card) => (
                      <div
                        className="w-[100px] h-[100px] rounded-lg overflow-hidden cursor-pointer shrink-0"
                        onClick={() => setShowItem(card.id)}
                      >
                        <img
                          src={card.image.src}
                          alt={card.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Card Bar */}
          </div>
        </div>
      </main>
    </div>
  );
}
