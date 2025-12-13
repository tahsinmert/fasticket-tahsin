"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { HeartIcon } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface FavoriteButtonProps {
  eventId: string;
  initialIsFavorited?: boolean;
  className?: string;
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "default" | "lg" | "icon";
}

export function FavoriteButton({
  eventId,
  initialIsFavorited = false,
  className,
  variant = "outline",
  size = "default",
}: FavoriteButtonProps) {
  const [isFavorited, setIsFavorited] = useState(initialIsFavorited);
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    setIsFavorited(initialIsFavorited);
  }, [initialIsFavorited]);

  const handleToggleFavorite = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      toast.error("Please login to add favorites");
      return;
    }

    setIsLoading(true);

    try {
      if (isFavorited) {
        // Remove from favorites
        const { error } = await supabase
          .from("favorites")
          .delete()
          .eq("event_id", eventId)
          .eq("user_id", user.id);

        if (error) throw error;

        setIsFavorited(false);
        toast.success("Removed from favorites");
      } else {
        // Add to favorites
        const { error } = await supabase
          .from("favorites")
          .insert({
            event_id: eventId,
            user_id: user.id,
          });

        if (error) throw error;

        setIsFavorited(true);
        toast.success("Added to favorites");
      }
    } catch (error: any) {
      console.error("Error toggling favorite:", error);
      toast.error(error.message || "Failed to update favorite");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      onClick={handleToggleFavorite}
      disabled={isLoading}
      variant={variant}
      size={size}
      className={cn(
        className,
        isFavorited && "bg-pink-500 hover:bg-pink-600 text-white border-pink-500"
      )}
    >
      <HeartIcon
        className={cn(
          "w-4 h-4 transition-all",
          isFavorited ? "fill-current" : ""
        )}
      />
      {size !== "icon" && (
        <span className="ml-2">
          {isFavorited ? "Favorited" : "Add to Favorites"}
        </span>
      )}
    </Button>
  );
}

