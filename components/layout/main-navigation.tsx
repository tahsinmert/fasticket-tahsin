// Editorial Modern Navigation - Vibrant & Minimal

"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/components/providers/auth-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { LogoutButton } from "@/components/logout-button";
import { createClient } from "@/lib/supabase/client";
import { Profile } from "@/types/database";
import { 
  TicketIcon, 
  BuildingIcon, 
  UserIcon, 
  MenuIcon, 
  SparklesIcon,
  CalendarIcon,
  LogInIcon,
  UserPlusIcon,
  PlusIcon,
  HeartIcon,
  ShoppingBagIcon,
  PlayIcon
} from "lucide-react";

export function MainNavigation() {
  const { user, isOrganizerAnywhere, organizations } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const loadProfile = async () => {
      if (!user) {
        setProfile(null);
        return;
      }

      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();

        if (error) {
          console.error("Error loading profile:", error);
          return;
        }

        setProfile(data);
      } catch (error) {
        console.error("Error loading profile:", error);
      }
    };

    loadProfile();
  }, [user]);

  const getInitials = () => {
    const fullname = profile?.fullname || user?.user_metadata?.fullname;
    if (!fullname) return "U";
    return fullname
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarUrl = () => {
    return profile?.avatar_url || user?.user_metadata?.avatar_url || "";
  };

  const getFullname = () => {
    return profile?.fullname || user?.user_metadata?.fullname || "User";
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className={`backdrop-blur-xl bg-white/80 dark:bg-gray-950/80 border-b border-gray-200/50 dark:border-gray-800/50 transition-all duration-300 ${
        isScrolled ? 'shadow-md mx-4 mt-4 rounded-full' : 'mx-0 mt-0 rounded-none'
      }`}>
        <div className={`container flex items-center justify-between px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto transition-all duration-300 ${
          isScrolled ? 'h-14' : 'h-16'
        }`}>
        {/* Logo */}
        <div className="flex items-center gap-8">
          <Link href="/" className="group flex items-center gap-3">
            <div className={`relative flex items-center transition-all duration-300 ${
              isScrolled ? 'w-24 h-9' : 'w-32 h-12'
            }`}>
              <Image 
                src="/logo.svg"
                alt="FasTicket Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Main Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              href="/events"
              className={`group relative font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 ${
                isScrolled ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
              }`}
            >
              Events
            </Link>
            <Link
              href="/categories"
              className={`group relative font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 ${
                isScrolled ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
              }`}
            >
              Categories
            </Link>
            <Link
              href="/trending"
              className={`group relative font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 ${
                isScrolled ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
              }`}
            >
              Trending
            </Link>
            <Link
              href="/merchandise"
              className={`group relative font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 ${
                isScrolled ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
              }`}
            >
              Merchandise
            </Link>
            <Link
              href="/video"
              className={`group relative font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 ${
                isScrolled ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
              }`}
            >
              Video
            </Link>
            {user && (
              <>
                <Link
                  href="/my-tickets"
                  className={`group relative font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 ${
                    isScrolled ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
                  }`}
                >
                  My Tickets
                </Link>
                <Link
                  href="/favorites"
                  className={`group relative font-medium text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-300 ${
                    isScrolled ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
                  }`}
                >
                  Favorites
                </Link>
              </>
            )}
          </nav>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
                <Link href="/auth/login">
                  Login
                </Link>
              </Button>
              <Button 
                asChild 
                size="sm" 
                className="hidden sm:inline-flex bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700"
              >
                <Link href="/auth/sign-up">
                  Sign Up
                </Link>
              </Button>
            </>
          ) : (
            <>
              {/* Create Organization Button */}
              {!isOrganizerAnywhere && (
                <Link 
                  href="/organizations/create"
                  className={`hidden lg:inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 ${
                    isScrolled ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
                  }`}
                >
                  <PlusIcon className={isScrolled ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
                  Create Org
                </Link>
              )}

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="relative focus:outline-none">
                    <Avatar className={`ring-2 ring-gray-200 dark:ring-gray-800 hover:ring-purple-500 transition-all duration-300 ${
                      isScrolled ? 'h-8 w-8' : 'h-9 w-9'
                    }`}>
                      <AvatarImage src={getAvatarUrl()} />
                      <AvatarFallback className={`bg-gradient-to-br from-purple-500 to-pink-500 text-white font-semibold transition-all duration-300 ${
                        isScrolled ? 'text-xs' : 'text-sm'
                      }`}>
                        {getInitials()}
                      </AvatarFallback>
                    </Avatar>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-72 p-2">
                  <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg mb-2">
                    <p className="text-sm font-semibold truncate">
                      {getFullname()}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {user.email}
                    </p>
                  </div>
                  
                  <DropdownMenuItem asChild className="cursor-pointer rounded-lg py-2.5">
                    <Link href="/profile">
                      <UserIcon className="mr-3 h-4 w-4" />
                      <span className="font-medium">Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  
                  <DropdownMenuItem asChild className="cursor-pointer rounded-lg py-2.5">
                    <Link href="/my-tickets">
                      <TicketIcon className="mr-3 h-4 w-4" />
                      <span className="font-medium">My Tickets</span>
                    </Link>
                  </DropdownMenuItem>

                  <DropdownMenuItem asChild className="cursor-pointer rounded-lg py-2.5">
                    <Link href="/favorites">
                      <HeartIcon className="mr-3 h-4 w-4" />
                      <span className="font-medium">Favorites</span>
                    </Link>
                  </DropdownMenuItem>

                  {isOrganizerAnywhere && (
                    <>
                      <DropdownMenuSeparator className="my-2" />
                      <div className="px-2 py-1.5">
                        <p className="text-xs font-bold text-muted-foreground uppercase">Organizations</p>
                      </div>
                      {organizations
                        .filter((org) => org.role === "organizer")
                        .map((org) => (
                          <DropdownMenuItem key={org.organization.id} asChild className="cursor-pointer rounded-lg py-2.5">
                            <Link
                              href={`/organizations/${org.organization.slug}/manage`}
                            >
                              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold mr-3">
                                {org.organization.name.charAt(0).toUpperCase()}
                              </div>
                              <span className="font-medium truncate">{org.organization.name}</span>
                            </Link>
                          </DropdownMenuItem>
                        ))}
                    </>
                  )}

                  <DropdownMenuSeparator className="my-2" />
                  <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                    <LogoutButton />
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <MenuIcon className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 p-0">
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="p-6 border-b">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="relative w-32 h-12 flex items-center">
                      <Image 
                        src="/logo.svg"
                        alt="FasTicket Logo"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  {user && (
                    <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={getAvatarUrl()} />
                        <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white font-semibold">
                          {getInitials()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">
                          {getFullname()}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile Nav Links */}
                <nav className="flex-1 p-6 space-y-1">
                  <Link
                    href="/events"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <CalendarIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="font-medium">Events</span>
                  </Link>
                  
                  <Link
                    href="/categories"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <CalendarIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="font-medium">Categories</span>
                  </Link>
                  
                  <Link
                    href="/trending"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <CalendarIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="font-medium">Trending</span>
                  </Link>
                  
                  <Link
                    href="/merchandise"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <ShoppingBagIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="font-medium">Merchandise</span>
                  </Link>
                  
                  <Link
                    href="/video"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <PlayIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="font-medium">Video</span>
                  </Link>
                  
                  {user && (
                    <>
                      <Link
                        href="/my-tickets"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      >
                        <TicketIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        <span className="font-medium">My Tickets</span>
                      </Link>

                      <Link
                        href="/favorites"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      >
                        <HeartIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        <span className="font-medium">Favorites</span>
                      </Link>
                      
                      <Link
                        href="/profile"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      >
                        <UserIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        <span className="font-medium">Profile</span>
                      </Link>

                      {!isOrganizerAnywhere && (
                        <Link
                          href="/organizations/create"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium"
                        >
                          <BuildingIcon className="w-5 h-5" />
                          <span>Create Organization</span>
                        </Link>
                      )}
                    </>
                  )}

                  {!user && (
                    <div className="space-y-3 pt-4">
                      <Button asChild size="lg" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700">
                        <Link href="/auth/sign-up" onClick={() => setMobileMenuOpen(false)}>
                          <UserPlusIcon className="w-4 h-4 mr-2" />
                          Sign Up
                        </Link>
                      </Button>
                      <Button asChild variant="outline" size="lg" className="w-full">
                        <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>
                          <LogInIcon className="w-4 h-4 mr-2" />
                          Login
                        </Link>
                      </Button>
                    </div>
                  )}
                </nav>

                {/* Mobile Footer */}
                {user && (
                  <div className="p-6 border-t">
                    <LogoutButton className="w-full" />
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
        </div>
      </div>
    </header>
  );
}

