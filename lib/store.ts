"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  address?: string;
  city?: string;
  avatar?: string;
}

export interface OutfitItem {
  id: string;
  name: string;
  image: string;
  category: "tops" | "bottoms" | "shoes" | "accessories";
  tags: string[];
  weather?: string[];
  events?: string[];
  colors?: string[];
  liked?: boolean;
}

export interface ChatMessage {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
  outfitSuggestions?: OutfitItem[];
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  signIn: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  register: (
    userData: Omit<User, "id"> & { password: string }
  ) => Promise<{ success: boolean; error?: string }>;
  signOut: () => void;
  setUser: (user: User) => void;
}

interface ClosetState {
  items: OutfitItem[];
  filters: {
    category: string;
    weather: string;
    events: string;
  };
  addItem: (item: Omit<OutfitItem, "id">) => void;
  toggleLike: (itemId: string) => void;
  setFilters: (filters: Partial<ClosetState["filters"]>) => void;
  getSuggested: () => OutfitItem[];
}

interface AvatarState {
  currentOutfit: OutfitItem[];
  setOutfit: (outfit: OutfitItem[]) => void;
  tryOn: (outfitId: string) => void;
  resetAvatar: () => void;
}

interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  sendMessage: (content: string) => Promise<void>;
  clearChat: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      signIn: async (email: string, password: string) => {
        // Mock API call with delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        if (email === "demo@stylinai.com" && password === "demo123456") {
          const user: User = {
            id: "1",
            firstName: "Sam",
            lastName: "Anderson",
            email: email,
            phone: "+1 (555) 123-4567",
            address: "123 Fashion St, New York, NY",
            city: "New York",
          };
          const token = "mock-jwt-token";

          set({ user, token, isAuthenticated: true });
          return { success: true };
        }

        return { success: false, error: "Invalid credentials" };
      },
      register: async (userData) => {
        // Mock API call with delay
        await new Promise((resolve) => setTimeout(resolve, 1200));

        const user: User = {
          id: Date.now().toString(),
          ...userData,
        };
        const token = "mock-jwt-token";

        set({ user, token, isAuthenticated: true });
        return { success: true };
      },
      signOut: () => {
        set({ user: null, token: null, isAuthenticated: false });
      },
      setUser: (user: User) => {
        set({ user });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export const useClosetStore = create<ClosetState>()(
  persist(
    (set, get) => ({
      items: [
        {
          id: "1",
          name: "Brown Jacket",
          image:
            "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/jacket.png",
          category: "tops",
          tags: ["casual", "warm", "brown"],
          weather: ["cool", "cold"],
          events: ["casual", "work"],
          colors: ["brown"],
          liked: true,
        },
        {
          id: "2",
          name: "Black Shoes",
          image:
            "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/shoe.png",
          category: "shoes",
          tags: ["formal", "versatile", "black"],
          weather: ["any"],
          events: ["work", "formal", "date"],
          colors: ["black"],
          liked: false,
        },
        {
          id: "3",
          name: "Casual Outfit",
          image:
            "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/outfit.png",
          category: "tops",
          tags: ["casual", "comfortable", "blue"],
          weather: ["warm"],
          events: ["casual", "weekend"],
          colors: ["blue", "white"],
          liked: true,
        },
        {
          id: "4",
          name: "Summer Dress",
          image:
            "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/jacket.png",
          category: "tops",
          tags: ["dress", "summer", "light"],
          weather: ["warm", "hot"],
          events: ["casual", "date", "party"],
          colors: ["white", "blue"],
          liked: true,
        },
        {
          id: "5",
          name: "Party Outfit",
          image:
            "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/outfit.png",
          category: "tops",
          tags: ["party", "elegant", "stylish"],
          weather: ["any"],
          events: ["party", "date", "night out"],
          colors: ["black", "gold"],
          liked: false,
        },
        {
          id: "6",
          name: "Sporty Look",
          image:
            "https://cdn.jsdelivr.net/gh/anserdev/virtual-closet@main/shoe.png",
          category: "shoes",
          tags: ["sporty", "comfortable", "athletic"],
          weather: ["any"],
          events: ["sports", "gym", "casual"],
          colors: ["white", "blue"],
          liked: false,
        },
      ],
      filters: {
        category: "all",
        weather: "all",
        events: "all",
      },
      addItem: (item) => {
        const newItem: OutfitItem = {
          ...item,
          id: Date.now().toString(),
        };
        set((state) => ({ items: [...state.items, newItem] }));
      },
      toggleLike: (itemId) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === itemId ? { ...item, liked: !item.liked } : item
          ),
        }));
      },
      setFilters: (newFilters) => {
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        }));
      },
      getSuggested: () => {
        const { items } = get();
        return items.slice(0, 3); // Return first 3 items as suggestions
      },
    }),
    {
      name: "closet-storage",
    }
  )
);

export const useAvatarStore = create<AvatarState>()(
  persist(
    (set, get) => ({
      currentOutfit: [],
      setOutfit: (outfit) => {
        set({ currentOutfit: outfit });
      },
      tryOn: (outfitId) => {
        const closetStore = useClosetStore.getState();
        const item = closetStore.items.find((i) => i.id === outfitId);
        if (item) {
          set((state) => ({ currentOutfit: [...state.currentOutfit, item] }));
        }
      },
      resetAvatar: () => {
        set({ currentOutfit: [] });
      },
    }),
    {
      name: "avatar-storage",
    }
  )
);

export const useChatStore = create<ChatState>()((set, get) => ({
  messages: [],
  isLoading: false,
  sendMessage: async (content: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      content,
      timestamp: new Date(),
    };

    set((state) => ({
      messages: [...state.messages, userMessage],
      isLoading: true,
    }));

    // Mock AI response with delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const closetStore = useClosetStore.getState();
    const allItems = closetStore.items;

    // Generate contextual suggestions based on user message
    let suggestions: OutfitItem[] = [];
    const lowerContent = content.toLowerCase();

    if (lowerContent.includes("party") || lowerContent.includes("night")) {
      suggestions = allItems.filter(
        (item) => item.events?.includes("party") || item.tags.includes("party")
      );
    } else if (
      lowerContent.includes("work") ||
      lowerContent.includes("business") ||
      lowerContent.includes("professional")
    ) {
      suggestions = allItems.filter(
        (item) =>
          item.events?.includes("work") || item.events?.includes("formal")
      );
    } else if (
      lowerContent.includes("casual") ||
      lowerContent.includes("weekend")
    ) {
      suggestions = allItems.filter(
        (item) =>
          item.events?.includes("casual") || item.tags.includes("casual")
      );
    } else if (
      lowerContent.includes("sport") ||
      lowerContent.includes("gym") ||
      lowerContent.includes("athletic")
    ) {
      suggestions = allItems.filter(
        (item) =>
          item.tags.includes("sporty") || item.events?.includes("sports")
      );
    } else if (
      lowerContent.includes("date") ||
      lowerContent.includes("romantic")
    ) {
      suggestions = allItems.filter((item) => item.events?.includes("date"));
    } else {
      // Default suggestions
      suggestions = closetStore.getSuggested();
    }

    // Ensure we have at least some suggestions
    if (suggestions.length === 0) {
      suggestions = allItems.slice(0, 3);
    }

    // Limit to 3 suggestions
    suggestions = suggestions.slice(0, 3);

    const responses = [
      "Here are some perfect outfit suggestions for you!",
      "I found some great options that would work perfectly!",
      "These outfits would be ideal for what you're looking for!",
      "Check out these stylish combinations I picked for you!",
    ];

    const assistantMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      type: "assistant",
      content: responses[Math.floor(Math.random() * responses.length)],
      timestamp: new Date(),
      outfitSuggestions: suggestions,
    };

    set((state) => ({
      messages: [...state.messages, assistantMessage],
      isLoading: false,
    }));
  },
  clearChat: () => {
    set({ messages: [] });
  },
}));
