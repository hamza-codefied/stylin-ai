"use client";

import type React from "react";
import { useState } from "react";
import Link from "next/link";
import { useAuthStore, useClosetStore } from "@/lib/store";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Search,
  Heart,
  Sparkles,
  Bell,
  Filter,
  ArrowUpRight,
} from "lucide-react";
import filter from "@/public/filter.png";
import { ASSETS } from "@/assets/manifest";
import sparkles from "@/public/sparkles.png";
import nav_tryon from "@/public/nav_tryon.png";
import newsparkle from "@/public/newsparkle.png";
import star from "@/public/star.png";

interface StatCardProps {
  title: string;
  count: number;
  icon?: React.ReactNode;
  variant: "purple" | "dark" | "light";
}

function StatCard({ title, count, icon, variant }: StatCardProps) {
  const variants = {
    purple: "bg-gradient-to-br from-purple-500 to-purple-600 text-white",
    dark: "bg-gradient-to-br from-gray-800 to-gray-900 text-white",
    light: "bg-gradient-to-br from-gray-200 to-gray-300 text-gray-900",
  };

  return (
    <Card className="relative overflow-hidden border-0 shadow-sm rounded-3xl">
      <CardContent className={`p-4 sm:p-6 ${variants[variant]}`}>
        <div className="flex items-center justify-between">
          <div className="flex flex-col items-start gap-3 sm:gap-5">
            <p
              className={`text-xs sm:text-sm font-medium mb-1 ${
                variant === "light" ? "text-gray-600" : "text-white/80"
              }`}
            >
              {title}
            </p>
            <p
              className={`text-xl sm:text-2xl md:text-3xl font-bold ${
                variant === "light" ? "text-gray-900" : "text-white"
              }`}
            >
              {count}
            </p>
          </div>
          {icon && (
            <div
              className={`${
                variant === "light" ? "text-gray-600" : "text-white/60"
              }`}
            >
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

interface OutfitCardProps {
  id: string;
  name: string;
  image: string;
  tags: string[];
  liked?: boolean;
  onLike?: (id: string) => void;
  onView?: (id: string) => void;
}

function OutfitCard({
  id,
  name,
  image,
  tags,
  liked = false,
  onLike,
  onView,
}: OutfitCardProps) {
  return (
    <Card className="group relative overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow border-0 p-2 rounded-2xl">
      <CardContent className="p-0">
        <div className="relative aspect-square">
          <img
            src={image || "/placeholder.svg"}
            alt={name}
            className="w-full h-full object-cover rounded-2xl"
            onError={(e) => {
              e.currentTarget.src = "/assorted-clothing-display.png";
            }}
          />
          <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
            <button
              onClick={() => onLike?.(id)}
              className={`p-1.5 sm:p-2 rounded-full backdrop-blur-sm transition-colors ${
                liked
                  ? "bg-red-500 text-white"
                  : "bg-white/90 text-gray-600 hover:text-red-500"
              }`}
            >
              <Heart
                className="h-3 w-3 sm:h-4 sm:w-4"
                fill={liked ? "currentColor" : "none"}
              />
            </button>
          </div>
        </div>
        <div className="p-3 sm:p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium text-sm sm:text-base text-gray-900">
              {name}
            </h3>
            <img
              src={sparkles.src}
              alt="AI Suggested"
              className="h-5 w-6 sm:h-6 sm:w-8 text-yellow-400"
            />
          </div>
          <div className="flex flex-wrap gap-1 mb-2 sm:mb-3">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-gray-200 text-black font-semibold text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <Button
            onClick={() => onView?.(id)}
            variant="outline"
            size="sm"
            className="w-full text-xs sm:text-sm bg-gray-900 text-white hover:bg-gray-800 border-0"
          >
            View
            <ArrowUpRight className="h-3 w-3 sm:h-4 sm:w-4 ml-1 sm:ml-2" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function HomePage() {
  const { user } = useAuthStore();
  const { items, toggleLike } = useClosetStore();
  const [searchQuery, setSearchQuery] = useState("");

  const savedOutfits = items.filter((item) => item.liked);
  const outfitsWithEvents = items.filter(
    (item) => item.events && item.events.length > 0
  );

  const handleViewOutfit = (id: string) => {
    console.log("View outfit:", id);
  };

  return (
    <div className="min-h-screen p-5 bg-gray-50">
      <Navigation />

      <main className="max-w-[1040px] mx-auto pl-0 lg:pl-20 px-4 xl:px-0 py-6 sm:py-8">
        <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4 sm:gap-0">
          <h1 className="text-sm sm:text-md md:text-lg font-medium text-gray-600">
            Good Morning {user?.firstName || "Sam"}! <br />
            <span className="text-gray-900 text-base sm:text-lg md:text-xl font-bold">
              Your Closet, Your Way!
            </span>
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <StatCard
            title="Outfits"
            count={10}
            variant="purple"
            icon={
              <img
                src={ASSETS.outfit}
                alt="Outfits"
                className="w-10 h-10 sm:w-12 sm:h-12"
              />
            }
          />
          <StatCard
            title="Outfits with Events"
            count={3}
            variant="dark"
            icon={
              <img
                src={ASSETS.calendar}
                alt="calendar"
                className="w-10 h-10 sm:w-12 sm:h-12"
              />
            }
          />
          <StatCard
            title="Saved Outfits"
            count={12}
            variant="light"
            icon={
              <img
                src={ASSETS.save}
                alt="save"
                className="w-10 h-10 sm:w-12 sm:h-12"
              />
            }
          />
        </div>

        <Card className="mb-6 sm:mb-8 overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 shadow-sm border-0 relative">
          <CardContent className="p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-black mb-4">
              Today's AI Outfit Suggestion
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-8">
              <div className="flex items-center gap-6 sm:gap-10">
                <img
                  src={ASSETS.cloud}
                  alt="AI Suggested Outfit"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg object-cover"
                />
                <img
                  src={ASSETS.edit}
                  alt="AI Suggested Outfit"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg object-cover"
                />
              </div>
              <div className="flex items-center gap-4 sm:gap-6 relative">
                <Link href="/try-on">
                  <Button className="bg-gray-900 hover:bg-gray-800 text-white px-4 sm:px-6 text-sm sm:text-base">
                    Try On
                  </Button>
                </Link>
                <img
                  src={ASSETS.avatarPlace}
                  alt="Outfit Model"
                  className="w-20 h-24 sm:w-24 sm:h-32 md:w-28 md:h-36 object-cover rounded-lg"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900">
              Your Saved Outfits
            </h2>
            <Link
              href="/closet"
              className="text-purple-600 hover:text-purple-700 text-sm sm:text-base font-medium"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <OutfitCard
                key={index}
                id={`outfit-${index}`}
                name="Brown Jacket"
                image={ASSETS.avatarPlace}
                tags={["Top", "Jacket", "Brown"]}
                liked={true}
                onLike={toggleLike}
                onView={handleViewOutfit}
              />
            ))}
          </div>
        </div>

        <div className="mb-6 sm:mb-8 rounded-2xl border-0">
          <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 mb-4">
            Today's AI Outfit Suggestion
          </h2>
          <Card className="bg-white border-0">
            <CardContent className="p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row items-start justify-between gap-4 sm:gap-6">
                <div className="flex flex-col items-start">
                  <p className="text-sm sm:text-base text-gray-600 mb-4">
                    Styled just for your preferences & closet items
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-12">
                    <Button className="w-full sm:w-[140px] bg-gray-900 hover:bg-gray-800 text-white text-sm sm:text-base">
                      <img
                        src={nav_tryon.src}
                        alt="Try On"
                        className="w-4 h-4 sm:w-5 sm:h-5 mr-2"
                      />
                      Try On
                    </Button>
                    <Button className="w-full sm:w-[140px] bg-[#00c7ff] hover:bg-[#00b8e6] text-white text-sm sm:text-base">
                      <img
                        src={newsparkle.src}
                        alt="Refine"
                        className="w-4 h-4 sm:w-5 sm:h-5 mr-2"
                      />
                      Refine
                    </Button>
                  </div>
                </div>
                <img
                  src={ASSETS.jacket}
                  alt="AI Suggestion"
                  className="w-full sm:w-1/2 md:w-1/3 max-w-[200px] h-auto object-cover rounded-lg"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="relative overflow-hidden bg-[#00c7ff] border-0">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
              <div className="flex flex-col items-start">
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-black mb-2 sm:mb-4">
                  AI Chatbot that Enhances Your Outfit
                </h3>
                <Button className="bg-gray-900 hover:bg-gray-800 text-white text-sm sm:text-base mt-2 sm:mt-4">
                  <img
                    src={star.src}
                    alt="Explore"
                    className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2"
                  />
                  Explore
                </Button>
              </div>
              <Link href="/stylin-ai">
                <img
                  src={ASSETS.robo}
                  alt="AI Chatbot"
                  className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 object-contain"
                />
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
