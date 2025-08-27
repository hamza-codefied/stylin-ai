"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ASSETS } from "@/assets/manifest";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/lib/store";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bell, Settings } from "lucide-react";
import nav_logo from "@/public/nav_logo.png";
import nav_home from "@/public/nav_home.png";
import navbar_closet from "@/public/navbar_closet.png";
import nav_tryon from "@/public/nav_tryon.png";
import nav_style from "@/public/nav_style.png";

const navItems = [
  { href: "/home", label: "Home", icon: nav_home },
  { href: "/closet", label: "Closet", icon: navbar_closet },
  { href: "/try-on", label: "Try On", icon: nav_tryon },
  { href: "/stylin-ai", label: "StylinAI", icon: nav_style },
];

export function Navigation() {
  const pathname = usePathname();
  const { user } = useAuthStore();

  return (
    <header className="py-2 sm:py-3 sticky top-0 z-50 w-full">
      <div className="container mx-auto px-4 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-0">
        <Link href="/home" className="flex items-center space-x-2">
          <img
            src={nav_logo.src}
            alt="StylinAI Logo"
            className="w-24 sm:w-28 md:w-32 h-auto object-contain"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </Link>

        <nav className="flex items-center justify-between w-full max-w-[1024px] bg-gray-900 rounded-md px-2 sm:px-3 py-2 sm:py-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-1 sm:gap-2 px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200",
                pathname === item.href
                  ? "bg-cyan-400 text-gray-900"
                  : "text-gray-300 hover:text-white hover:bg-gray-800"
              )}
            >
              <img
                src={item.icon.src}
                alt={item.label}
                className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
              />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center space-x-3 sm:space-x-4">
          <button className="p-1.5 sm:p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
            <Bell className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
          <Link href="/profile" className="flex items-center">
            <Avatar className="h-8 w-8 sm:h-9 sm:w-9 border-2 border-gray-200">
              <AvatarImage
                src={user?.avatar || ASSETS.avatarPlace}
                alt="Profile"
              />
              <AvatarFallback className="bg-purple-100 text-purple-600 text-xs sm:text-sm font-medium">
                {user?.firstName?.[0]}
                {user?.lastName?.[0]}
              </AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </div>
    </header>
  );
}
