"use client";

import type React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ASSETS } from "@/assets/manifest";
import { useAuthStore } from "@/lib/store";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Edit2,
  Check,
  X,
  Shield,
  LogOut,
  Camera,
  MapPin,
  Phone,
  Mail,
  User,
  Calendar,
  ArrowBigRight,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import profile from "@/public/profile.png";
import name from "@/public/name.png";
import email from "@/public/email.png";
import phone from "@/public/phone.png";
import address from "@/public/address.png";
import city from "@/public/city.png";
import edit from "@/public/edit.png";
import security from "@/public/security.png";
import signout from "@/public/signout.png";

interface EditableFieldProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  type?: "text" | "email" | "tel" | "date";
  onSave: (value: string) => void;
  validation?: (value: string) => string | null;
  isEditable: boolean;
}

function EditableField({
  label,
  value,
  icon,
  type = "text",
  onSave,
  validation,
  isEditable,
}: EditableFieldProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
  const [error, setError] = useState<string | null>(null);

  const handleEdit = () => {
    if (!isEditable) return;
    setIsEditing(true);
    setEditValue(value);
    setError(null);
  };

  const handleSave = () => {
    if (validation) {
      const validationError = validation(editValue);
      if (validationError) {
        setError(validationError);
        return;
      }
    }

    onSave(editValue);
    setIsEditing(false);
    setError(null);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditValue(value);
    setError(null);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  return (
    <div className="flex items-center bg-white justify-between p-2 sm:p-3 border-2 rounded-2xl">
      <div className="flex items-center space-x-2 sm:space-x-3 flex-1">
        <div className="text-gray-400">{icon}</div>
        <div className="flex-1">
          <Label className="text-xs sm:text-sm font-medium text-gray-700 mb-1 block">
            {label}
          </Label>
          {isEditing ? (
            <div className="space-y-1">
              <Input
                type={type}
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={handleKeyPress}
                className={cn(
                  "h-8 sm:h-9 text-xs sm:text-sm",
                  error ? "border-red-500" : ""
                )}
                autoFocus
              />
              {error && <p className="text-red-500 text-xs">{error}</p>}
            </div>
          ) : (
            <p className="text-gray-900 text-xs sm:text-sm">
              {value || "Not provided"}
            </p>
          )}
        </div>
      </div>
      {isEditable && (
        <div className="flex items-center space-x-1">
          {isEditing ? (
            <>
              <Button
                size="sm"
                variant="ghost"
                onClick={handleSave}
                className="h-7 sm:h-8 w-7 sm:w-8 p-0 text-green-600"
              >
                <Check className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={handleCancel}
                className="h-7 sm:h-8 w-7 sm:w-8 p-0 text-red-600"
              >
                <X className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <Button
              size="sm"
              variant="ghost"
              onClick={handleEdit}
              className="h-7 sm:h-8 w-7 sm:w-8 p-0 text-gray-400"
            >
              <Edit2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

export default function ProfilePage() {
  const { user, setUser, signOut } = useAuthStore();
  const router = useRouter();
  const [isEditable, setIsEditable] = useState(false);

  if (!user) {
    return null;
  }

  const validateEmail = (email: string): string | null => {
    if (!email.trim()) return "Email is required";
    if (!/\S+@\S+\.\S+/.test(email)) return "Email is invalid";
    return null;
  };

  const validatePhone = (phone: string): string | null => {
    if (phone && !/^\+?[\d\s\-()]+$/.test(phone))
      return "Phone number is invalid";
    return null;
  };

  const validateName = (name: string): string | null => {
    if (!name.trim()) return "This field is required";
    if (name.length < 2) return "Must be at least 2 characters";
    return null;
  };

  const handleUpdateField = (field: keyof typeof user, value: string) => {
    setUser({ ...user, [field]: value });
  };

  const handleSignOut = () => {
    signOut();
    router.push("/signin");
  };

  const handleSecuritySettings = () => {
    console.log("Navigate to security settings");
  };

  const handlePrivacySettings = () => {
    console.log("Navigate to privacy settings");
  };

  const handleChangeProfilePicture = () => {
    console.log("Change profile picture");
  };

  const toggleEdit = () => {
    setIsEditable((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main className="max-w-[1000px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column - Profile Picture */}
          <div className="flex flex-col items-start space-y-4 sm:space-y-6">
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">
              Profile
            </h1>
            <div className="w-48 sm:w-64 h-48 sm:h-64 mb-4">
              <img
                src={profile.src}
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            </div>

            <Button
              onClick={handlePrivacySettings}
              variant="outline"
              className="w-full sm:w-64 bg-[#00c7ff]"
            >
              <Shield className="h-4 w-4 mr-2" />
              Privacy Settings
            </Button>
          </div>

          {/* Right Column - Personal Information */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {/* Personal Information Card */}
            <div>
              <div className="flex items-center justify-between mb-3 sm:mb-4 px-0 sm:px-5">
                <span className="text-base sm:text-lg md:text-xl mb-4">
                  Personal Information
                </span>
                <button onClick={toggleEdit}>
                  <img
                    src={edit.src}
                    alt="Edit"
                    className="h-5 w-5 sm:h-6 sm:w-6 object-cover"
                  />
                </button>
              </div>
              <CardContent className="space-y-3 sm:space-y-4 p-0">
                <EditableField
                  label="Full Name"
                  value={user.firstName + " " + user.lastName}
                  icon={
                    <img
                      src={name.src}
                      alt="Name"
                      className="h-5 w-5 sm:h-6 sm:w-6 rounded-full object-cover"
                    />
                  }
                  onSave={(value) => handleUpdateField("firstName", value)}
                  validation={validateName}
                  isEditable={isEditable}
                />

                <EditableField
                  label="Email Address"
                  value={user.email}
                  icon={
                    <img
                      src={email.src}
                      alt="Email"
                      className="h-5 w-5 sm:h-6 sm:w-6 rounded-full object-cover"
                    />
                  }
                  type="email"
                  onSave={(value) => handleUpdateField("email", value)}
                  validation={validateEmail}
                  isEditable={isEditable}
                />
                <EditableField
                  label="Phone Number"
                  value={user.phone || ""}
                  icon={
                    <img
                      src={phone.src}
                      alt="Phone"
                      className="h-5 w-5 sm:h-6 sm:w-6 rounded-full object-cover"
                    />
                  }
                  type="tel"
                  onSave={(value) => handleUpdateField("phone", value)}
                  validation={validatePhone}
                  isEditable={isEditable}
                />
                <EditableField
                  label="Address"
                  value={"Street 24"}
                  icon={
                    <img
                      src={address.src}
                      alt="Address"
                      className="h-5 w-5 sm:h-6 sm:w-6 rounded-full object-cover"
                    />
                  }
                  type="text"
                  onSave={(value) => handleUpdateField("address", value)}
                  isEditable={isEditable}
                />

                <EditableField
                  label="City"
                  value={"NewYork"}
                  icon={
                    <img
                      src={city.src}
                      alt="City"
                      className="h-5 w-5 sm:h-6 sm:w-6 rounded-full object-cover"
                    />
                  }
                  type="text"
                  onSave={(value) => handleUpdateField("city", value)}
                  isEditable={isEditable}
                />
              </CardContent>
            </div>

            {/* Account Settings Card */}
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-base sm:text-lg md:text-xl">Account</h2>
              <div className="flex items-center border-2 rounded-2xl border-gray-200 p-3 sm:p-4 bg-white w-full sm:max-w-[570px] space-x-2 sm:space-x-3 flex-1">
                <div className="flex items-center space-x-2 sm:space-x-3 flex-1">
                  <img
                    src={security.src}
                    alt="Security"
                    className="h-5 w-5 sm:h-6 sm:w-6 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <Label className="text-xs sm:text-sm font-medium text-gray-700 block">
                      Security
                    </Label>
                  </div>
                </div>
                <ArrowRight className="text-gray-400 w-4 h-4" />
              </div>
              <div className="flex items-center border-2 rounded-2xl border-gray-200 p-3 sm:p-4 bg-white w-full sm:max-w-[570px] space-x-2 sm:space-x-3 flex-1">
                <div className="flex items-center space-x-2 sm:space-x-3 flex-1">
                  <img
                    src={signout.src}
                    alt="Sign Out"
                    className="h-5 w-5 sm:h-6 sm:w-6 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <Label className="text-xs sm:text-sm font-medium text-red-500 block">
                      Sign Out
                    </Label>
                  </div>
                </div>
                <ArrowRight className="text-gray-400 w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
