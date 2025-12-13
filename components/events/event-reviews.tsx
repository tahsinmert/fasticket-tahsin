"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { StarIcon, SendIcon, EditIcon, TrashIcon } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";
import { EventReviewWithProfile, Profile } from "@/types/database";
import { cn } from "@/lib/utils";

interface EventReviewsProps {
  eventId: string;
  userId?: string;
}

export function EventReviews({ eventId, userId }: EventReviewsProps) {
  const [reviews, setReviews] = useState<EventReviewWithProfile[]>([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [averageRating, setAverageRating] = useState(0);
  const supabase = createClient();

  useEffect(() => {
    loadReviews();
  }, [eventId]);

  const loadReviews = async () => {
    const { data, error } = await supabase
      .from("event_reviews")
      .select(
        `
        *,
        profile:profiles(id, fullname, avatar_url)
      `
      )
      .eq("event_id", eventId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error loading reviews:", error);
      return;
    }

    setReviews(data || []);

    // Calculate average rating
    if (data && data.length > 0) {
      const avg =
        data.reduce((sum, review) => sum + review.rating, 0) / data.length;
      setAverageRating(avg);
    }
  };

  const handleSubmitReview = async () => {
    if (!userId) {
      toast.error("Please login to leave a review");
      return;
    }

    if (!comment.trim()) {
      toast.error("Please enter a comment");
      return;
    }

    setIsSubmitting(true);

    try {
      if (editingReviewId) {
        // Update existing review
        const { error } = await supabase
          .from("event_reviews")
          .update({
            rating,
            comment: comment.trim(),
          })
          .eq("id", editingReviewId)
          .eq("user_id", userId);

        if (error) throw error;

        toast.success("Review updated successfully");
        setEditingReviewId(null);
      } else {
        // Create new review
        const { error } = await supabase
          .from("event_reviews")
          .insert({
            event_id: eventId,
            user_id: userId,
            rating,
            comment: comment.trim(),
          });

        if (error) throw error;

        toast.success("Review submitted successfully");
      }

      setComment("");
      setRating(5);
      loadReviews();
    } catch (error: any) {
      console.error("Error submitting review:", error);
      toast.error(
        error.message || "Failed to submit review. Make sure you have a booking for this event."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!confirm("Are you sure you want to delete this review?")) return;

    try {
      const { error } = await supabase
        .from("event_reviews")
        .delete()
        .eq("id", reviewId)
        .eq("user_id", userId);

      if (error) throw error;

      toast.success("Review deleted successfully");
      loadReviews();
    } catch (error: any) {
      console.error("Error deleting review:", error);
      toast.error(error.message || "Failed to delete review");
    }
  };

  const handleEditReview = (review: EventReviewWithProfile) => {
    setEditingReviewId(review.id);
    setRating(review.rating);
    setComment(review.comment || "");
  };

  const userReview = reviews.find((r) => r.user_id === userId);

  return (
    <div className="space-y-6">
      {/* Average Rating */}
      {reviews.length > 0 && (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-5xl font-bold">
                  {averageRating.toFixed(1)}
                </div>
                <div className="flex items-center gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <StarIcon
                      key={star}
                      className={cn(
                        "w-5 h-5",
                        star <= averageRating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      )}
                    />
                  ))}
                </div>
                <div className="text-sm text-muted-foreground mt-2">
                  {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
                </div>
              </div>
              <div className="flex-1 space-y-2">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = reviews.filter((r) => r.rating === star).length;
                  const percentage = (count / reviews.length) * 100;
                  return (
                    <div key={star} className="flex items-center gap-2">
                      <span className="text-sm w-8">{star}</span>
                      <StarIcon className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-yellow-400"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground w-8">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Review Form */}
      {userId && !userReview && (
        <Card>
          <CardHeader>
            <CardTitle>Write a Review</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <StarIcon
                      className={cn(
                        "w-8 h-8",
                        star <= rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      )}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Textarea
                placeholder="Share your experience..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
              />
            </div>
            <Button
              onClick={handleSubmitReview}
              disabled={isSubmitting}
              className="w-full"
            >
              <SendIcon className="w-4 h-4 mr-2" />
              Submit Review
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Edit Review Form */}
      {userId && editingReviewId && userReview?.id === editingReviewId && (
        <Card className="border-2 border-purple-500">
          <CardHeader>
            <CardTitle>Edit Your Review</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <StarIcon
                      className={cn(
                        "w-8 h-8",
                        star <= rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      )}
                    />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Textarea
                placeholder="Share your experience..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
              />
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleSubmitReview}
                disabled={isSubmitting}
                className="flex-1"
              >
                <SendIcon className="w-4 h-4 mr-2" />
                Update Review
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setEditingReviewId(null);
                  setComment("");
                  setRating(5);
                }}
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center text-muted-foreground">
              No reviews yet. Be the first to review this event!
            </CardContent>
          </Card>
        ) : (
          reviews.map((review) => (
            <Card key={review.id}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar>
                    <AvatarImage
                      src={review.profile.avatar_url || undefined}
                    />
                    <AvatarFallback>
                      {review.profile.fullname.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">
                          {review.profile.fullname}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {new Date(review.created_at).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            }
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <StarIcon
                              key={star}
                              className={cn(
                                "w-4 h-4",
                                star <= review.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              )}
                            />
                          ))}
                        </div>
                        {userId === review.user_id && (
                          <div className="flex gap-2 ml-4">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditReview(review)}
                            >
                              <EditIcon className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteReview(review.id)}
                            >
                              <TrashIcon className="w-4 h-4 text-red-500" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                    {review.comment && (
                      <p className="text-muted-foreground whitespace-pre-wrap">
                        {review.comment}
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
