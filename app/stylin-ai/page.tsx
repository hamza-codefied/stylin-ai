"use client";

import type React from "react";
import { useState, useRef, useEffect } from "react";
import { ASSETS } from "@/assets/manifest";
import {
  useChatStore,
  useClosetStore,
  type ChatMessage,
  type OutfitItem,
} from "@/lib/store";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickActionChipProps {
  label: string;
  onClick: () => void;
}

function QuickActionChip({ label, onClick }: QuickActionChipProps) {
  return (
    <button
      onClick={onClick}
      className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs sm:text-sm rounded-full transition-colors whitespace-nowrap"
    >
      {label}
    </button>
  );
}

interface OutfitSuggestionCardProps {
  outfit: OutfitItem;
  onSave: () => void;
  onTryOn: () => void;
  onRegenerate: () => void;
}

function OutfitSuggestionCard({
  outfit,
  onSave,
  onTryOn,
  onRegenerate,
}: OutfitSuggestionCardProps) {
  return (
    <Card className="w-40 sm:w-48 bg-white shadow-sm border">
      <CardContent className="p-2 sm:p-3">
        <div className="aspect-square rounded-lg overflow-hidden mb-2 sm:mb-3 bg-gray-100">
          <img
            src={outfit.image || "/placeholder.svg"}
            alt={outfit.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "/outfit-suggestion-card.png";
            }}
          />
        </div>
        <h4 className="font-medium text-gray-900 text-xs sm:text-sm mb-2">
          {outfit.name}
        </h4>
        <div className="flex flex-wrap gap-1 mb-2 sm:mb-3">
          {outfit.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-1">
          <Button
            onClick={onSave}
            size="sm"
            variant="outline"
            className="flex-1 text-xs bg-transparent"
          >
            Save
          </Button>
          <Button
            onClick={onTryOn}
            size="sm"
            className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white text-xs"
          >
            Try On
          </Button>
          <Button
            onClick={onRegenerate}
            size="sm"
            variant="outline"
            className="px-2 bg-transparent"
          >
            <RotateCcw className="h-3 w-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

interface ChatBubbleProps {
  message: ChatMessage;
  onSaveOutfit?: (outfit: OutfitItem) => void;
  onTryOnOutfit?: (outfit: OutfitItem) => void;
  onRegenerateOutfit?: (outfit: OutfitItem) => void;
}

function ChatBubble({
  message,
  onSaveOutfit,
  onTryOnOutfit,
  onRegenerateOutfit,
}: ChatBubbleProps) {
  const isUser = message.type === "user";

  return (
    <div
      className={cn(
        "flex gap-2 sm:gap-3 mb-4 sm:mb-6 w-full",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      {!isUser && (
        <Avatar className="h-6 w-6 sm:h-8 sm:w-8 mt-1">
          <AvatarImage
            src={ASSETS.chatbot || "/placeholder.svg"}
            alt="StylinAI"
          />
          <AvatarFallback className="bg-purple-100 text-purple-600">
            AI
          </AvatarFallback>
        </Avatar>
      )}

      <div
        className={cn(
          "max-w-[80%] sm:max-w-[70%]",
          isUser ? "order-first" : ""
        )}
      >
        <div
          className={cn(
            "rounded-2xl px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm",
            isUser
              ? "bg-purple-600 text-white ml-auto"
              : "bg-white border border-gray-200 text-gray-900 shadow-sm"
          )}
        >
          {message.content}
        </div>

        {/* Outfit Suggestions */}
        {message.outfitSuggestions && message.outfitSuggestions.length > 0 && (
          <div className="flex gap-2 sm:gap-3 mt-2 sm:mt-3 overflow-x-auto pb-2">
            {message.outfitSuggestions.map((outfit) => (
              <OutfitSuggestionCard
                key={outfit.id}
                outfit={outfit}
                onSave={() => onSaveOutfit?.(outfit)}
                onTryOn={() => onTryOnOutfit?.(outfit)}
                onRegenerate={() => onRegenerateOutfit?.(outfit)}
              />
            ))}
          </div>
        )}

        <div className="text-xs text-gray-500 mt-1">
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>

      {isUser && (
        <Avatar className="h-6 w-6 sm:h-8 sm:w-8 mt-1">
          <AvatarFallback className="bg-purple-100 text-purple-600">
            U
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}

function WelcomeState({
  onQuickAction,
}: {
  onQuickAction: (message: string) => void;
}) {
  return (
    <div className="flex flex-col items-center justify-between px-4 sm:px-8">
      <div className="text-center max-w-md">
        <div className="w-40 sm:w-56 h-40 sm:h-56 mx-auto mb-2 relative">
          <img
            src={ASSETS.chatbot || "/placeholder.svg"}
            alt="StylinAI"
            className="w-full h-full object-cover"
          />
        </div>

        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 mb-2 sm:mb-3">
          Welcome to Stylin AI
        </h2>
        <p className="text-gray-600 mb-8 sm:mb-12 leading-relaxed text-xs sm:text-sm">
          Hi Usaid! I’m your personal stylist. Tell me the occasion, weather, or
          mood, I’ll find the perfect look from your closet.
        </p>
      </div>
    </div>
  );
}

export default function StylinAIPage() {
  const { messages, isLoading, sendMessage } = useChatStore();
  const { toggleLike } = useClosetStore();
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const message = inputValue.trim();
    setInputValue("");
    await sendMessage(message);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleQuickAction = async (message: string) => {
    await sendMessage(message);
  };

  const handleSaveOutfit = (outfit: OutfitItem) => {
    toggleLike(outfit.id);
    console.log("Saved outfit:", outfit.name);
  };

  const handleTryOnOutfit = (outfit: OutfitItem) => {
    console.log("Try on outfit:", outfit.name);
  };

  const handleRegenerateOutfit = async (outfit: OutfitItem) => {
    await sendMessage(`Generate more outfits similar to ${outfit.name}`);
  };

  const hasMessages = messages.length > 0;

  return (
    <div className="h-screen p-5 bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50">
      <Navigation />

      <main className="max-w-[1040px] mx-auto px-4 sm:px-6 py-6 sm:py-8 bg-white rounded-2xl flex flex-col">
        <div className="flex-1 mb-4 sm:mb-6 flex flex-col items-center justify-center overflow-y-auto">
          {!hasMessages ? (
            <>
              <div className="w-full h-full flex flex-col items-center justify-between px-4 sm:px-5">
                <WelcomeState onQuickAction={handleQuickAction} />
                <div className="flex flex-col sm:flex-row w-full justify-between gap-2 sm:gap-3">
                  <button
                    onClick={() => handleQuickAction("Casual Day Outfit")}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#00c7ff] text-black text-xs sm:text-sm rounded-full transition-colors"
                  >
                    Casual Day Outfit
                  </button>
                  <button
                    onClick={() => handleQuickAction("Rainy Date Outfit")}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white border-2 border-gray-400 text-gray-700 text-xs sm:text-sm rounded-full transition-colors"
                  >
                    Rainy Date Outfit
                  </button>
                  <button
                    onClick={() => handleQuickAction("Dressy Date Outfit")}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white border-2 border-gray-400 text-gray-700 text-xs sm:text-sm rounded-full transition-colors"
                  >
                    Dressy Date Outfit
                  </button>
                  <button
                    onClick={() => handleQuickAction("Mix & Match")}
                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white border-2 border-gray-400 text-gray-700 text-xs sm:text-sm rounded-full transition-colors"
                  >
                    Mix & Match
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-3 sm:space-y-4 py-3 sm:py-4 px-4 sm:px-5">
              {messages.map((message) => (
                <ChatBubble
                  key={message.id}
                  message={message}
                  onSaveOutfit={handleSaveOutfit}
                  onTryOnOutfit={handleTryOnOutfit}
                  onRegenerateOutfit={handleRegenerateOutfit}
                />
              ))}
              {isLoading && (
                <div className="flex gap-2 sm:gap-3 mb-4 sm:mb-6">
                  <Avatar className="h-6 w-6 sm:h-8 sm:w-8 mt-1">
                    <AvatarImage
                      src={ASSETS.chatbot || "/placeholder.svg"}
                      alt="StylinAI"
                    />
                    <AvatarFallback className="bg-purple-100 text-purple-600">
                      AI
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-white border border-gray-200 rounded-2xl px-3 sm:px-4 py-2 sm:py-3 shadow-sm">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
        <div className="px-4 sm:px-6">
          <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-6">
            <div className="flex gap-3 sm:gap-4 items-center">
              <div className="flex-1">
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Style me for a party"
                  className="border-2 px-2 sm:px-3 bg-transparent focus:ring-0 text-xs sm:text-base h-10 sm:h-12"
                  disabled={isLoading}
                />
              </div>
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="bg-gray-900 hover:bg-gray-800 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl h-10 sm:h-12 flex items-center justify-center"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
