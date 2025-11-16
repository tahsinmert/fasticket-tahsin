// RFC-004: Create Organization Form Component

"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface CreateOrganizationFormProps {
  userId?: string;
}

export function CreateOrganizationForm({ userId }: CreateOrganizationFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const generateSlug = (name: string): string => {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const slug = generateSlug(name);

    if (!slug) {
      toast.error("Please enter a valid organization name");
      setIsLoading(false);
      return;
    }

    try {
      // Get authenticated user from client
      const { data: { user: authUser }, error: authError } = await supabase.auth.getUser();
      
      if (authError || !authUser) {
        console.error("Auth error:", authError);
        toast.error("You must be logged in to create an organization");
        router.push("/auth/login");
        setIsLoading(false);
        return;
      }

      const currentUserId = userId || authUser.id;

      // Verify user profile exists
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("id")
        .eq("id", currentUserId)
        .maybeSingle();

      if (profileError) {
        // Use JSON.stringify to properly serialize the error object
        console.error("Profile error:", JSON.stringify(profileError, null, 2));
        console.error("Profile error details:", {
          message: profileError?.message,
          details: profileError?.details,
          hint: profileError?.hint,
          code: profileError?.code,
        });
        toast.error(profileError.message || "User profile not found. Please contact support.");
        setIsLoading(false);
        return;
      }

      if (!profile) {
        console.error("Profile not found for user:", currentUserId);
        // Profile should be created by trigger, but if it doesn't exist, try to create it
        console.log("Attempting to create profile for user:", currentUserId);
        const fullname = authUser.user_metadata?.fullname || authUser.email?.split("@")[0] || "User";
        console.log("Profile data to insert:", { id: currentUserId, fullname });
        
        const { data: newProfile, error: createProfileError } = await supabase
          .from("profiles")
          .insert({
            id: currentUserId,
            fullname: fullname,
          })
          .select()
          .single();

        if (createProfileError) {
          console.error("Failed to create profile - Error object:", createProfileError);
          console.error("Failed to create profile - JSON:", JSON.stringify(createProfileError, Object.getOwnPropertyNames(createProfileError), 2));
          console.error("Error details:", {
            message: createProfileError?.message,
            details: createProfileError?.details,
            hint: createProfileError?.hint,
            code: createProfileError?.code,
          });
          
          // Check if it's a policy error
          if (createProfileError?.code === '42501' || createProfileError?.message?.includes('policy')) {
            toast.error("Database policy error: Please run the migration 003_add_profile_insert_policy.sql in your Supabase dashboard");
          } else {
            toast.error(createProfileError?.message || "Unable to create user profile. Please contact support.");
          }
          setIsLoading(false);
          return;
        }

        if (!newProfile) {
          console.error("Profile creation returned no data and no error");
          toast.error("Profile creation failed silently. Please contact support.");
          setIsLoading(false);
          return;
        }

        console.log("Successfully created missing profile for user:", currentUserId, newProfile);
      }

      // Check if slug already exists
      const { data: existing, error: checkError } = await supabase
        .from("organizations")
        .select("id")
        .eq("slug", slug)
        .maybeSingle();

      if (checkError) {
        console.error("Slug check error:", checkError);
        throw checkError;
      }

      if (existing) {
        toast.error("An organization with this name already exists");
        setIsLoading(false);
        return;
      }

      // Create organization
      const { data: organization, error } = await supabase
        .from("organizations")
        .insert({
          name,
          slug,
          description: description || null,
          created_by: currentUserId,
        })
        .select()
        .single();

      if (error) {
        console.error("Organization creation error:", {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code,
        });
        throw error;
      }

      if (!organization) {
        throw new Error("Organization was not created");
      }

      console.log("Organization created successfully:", organization);
      console.log("Organization slug:", organization.slug);
      console.log("Organization ID:", organization.id);
      
      // Verify the organization exists before redirecting
      const { data: verifyOrg, error: verifyError } = await supabase
        .from("organizations")
        .select("id, slug")
        .eq("id", organization.id)
        .single();
      
      if (verifyError || !verifyOrg) {
        console.error("Failed to verify organization after creation:", verifyError);
        toast.error("Organization created but verification failed. Please refresh the page.");
        setIsLoading(false);
        return;
      }
      
      console.log("Organization verified, redirecting to:", `/organizations/${organization.slug}`);
      toast.success("Organization created successfully!");
      
      // Use window.location for a hard redirect to ensure the page loads fresh
      window.location.href = `/organizations/${organization.slug}`;
    } catch (error: any) {
      console.error("Error creating organization:", error);
      const errorMessage = error?.message || error?.details || "Failed to create organization";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Organization Details</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Organization Name *</Label>
            <Input
              id="name"
              type="text"
              placeholder="My Awesome Events"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={3}
              maxLength={100}
            />
            {name && (
              <p className="text-xs text-muted-foreground">
                URL: /organizations/{generateSlug(name)}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Tell people what your organization is about..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              maxLength={500}
            />
            <p className="text-xs text-muted-foreground">
              {description.length}/500 characters
            </p>
          </div>

          <div className="flex gap-4">
            <Button type="submit" disabled={isLoading || !name}>
              {isLoading ? "Creating..." : "Create Organization"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

