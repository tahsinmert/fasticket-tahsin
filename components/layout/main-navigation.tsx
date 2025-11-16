// Editorial Modern Navigation - Vibrant & Minimal

"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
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
import { 
  TicketIcon, 
  BuildingIcon, 
  UserIcon, 
  MenuIcon, 
  SparklesIcon,
  CalendarIcon,
  LogInIcon,
  UserPlusIcon,
  PlusIcon
} from "lucide-react";
import { motion } from "framer-motion";

export function MainNavigation() {
  const { user, isOrganizerAnywhere, organizations } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll listener for navbar animation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getInitials = () => {
    if (!user?.user_metadata?.fullname) return "U";
    return user.user_metadata.fullname
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-500 ease-out">
      <div 
        className={`backdrop-blur-2xl bg-gradient-to-r from-purple-600/95 via-pink-600/95 to-orange-600/95 dark:from-purple-900/95 dark:via-pink-900/95 dark:to-orange-900/95 shadow-2xl shadow-purple-500/20 transition-all duration-500 ease-out ${
          isScrolled 
            ? 'mx-4 mt-4 rounded-full' 
            : 'mx-0 mt-0 rounded-none'
        }`}
      >
        <div className={`container flex items-center justify-between px-6 max-w-7xl mx-auto transition-all duration-500 ease-out ${
          isScrolled ? 'h-14' : 'h-16'
        }`}>
        {/* Logo */}
        <div className="flex items-center gap-10">
          <Link href="/" className="group flex items-center gap-2.5">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={`rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 transition-all duration-500 ease-out ${
                isScrolled ? 'w-8 h-8' : 'w-9 h-9'
              }`}
            >
              <SparklesIcon className={`text-white transition-all duration-500 ease-out ${
                isScrolled ? 'w-4 h-4' : 'w-5 h-5'
              }`} />
            </motion.div>
            <span className={`font-black tracking-tight text-white transition-all duration-500 ease-out ${
              isScrolled ? 'text-lg' : 'text-xl'
            }`}>
              FasTicket
            </span>
          </Link>

          {/* Main Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              href="/events"
              className="group relative px-5 py-2 text-sm font-semibold text-white/90 hover:text-white transition-all"
            >
              Events
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Link>
            {user && (
              <Link
                href="/my-tickets"
                className="group relative px-5 py-2 text-sm font-semibold text-white/90 hover:text-white transition-all"
              >
                My Tickets
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            )}
          </nav>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {!user ? (
            <>
              <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex text-white hover:text-white hover:bg-white/10">
                <Link href="/auth/login">
                  Login
                </Link>
              </Button>
              <Button 
                asChild 
                size="sm" 
                className="hidden sm:inline-flex bg-white text-purple-600 hover:bg-white/90 font-bold shadow-xl"
              >
                <Link href="/auth/sign-up">
                  Sign Up
                </Link>
              </Button>
            </>
          ) : (
            <>
              {/* Create Organization Button - Editorial Style */}
              {!isOrganizerAnywhere && (
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="hidden lg:block"
                >
                  <Link 
                    href="/organizations/create"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-purple-600 font-bold text-sm rounded-full border-2 border-transparent shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0.5 bg-white rounded-full" />
                    <PlusIcon className="w-4 h-4 relative z-10 group-hover:text-purple-600" />
                    <span className="relative z-10 group-hover:text-purple-600">Create Org</span>
                  </Link>
                </motion.div>
              )}

              {/* User Menu - Editorial Style */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative focus:outline-none"
                  >
                    <Avatar className="h-10 w-10 ring-2 ring-white/30 hover:ring-white/60 transition-all">
                      <AvatarImage src={user.user_metadata?.avatar_url || ""} />
                      <AvatarFallback className="bg-white text-purple-600 font-black text-sm">
                        {getInitials()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 border-2 border-white rounded-full" />
                  </motion.button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-72 p-2 border-2 border-purple-200/50 dark:border-purple-800/50">
                  <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/50 dark:to-pink-950/50 rounded-lg mb-2">
                    <p className="text-sm font-bold truncate">
                      {user.user_metadata?.fullname || "User"}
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
              <Button variant="ghost" size="icon" className="lg:hidden text-white hover:bg-white/10 hover:text-white">
                <MenuIcon className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 p-0">
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="p-6 border-b bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                      <SparklesIcon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-black text-white">
                      FasTicket
                    </span>
                  </div>
                  {user && (
                    <div className="flex items-center gap-3 p-3 bg-white dark:bg-gray-900 rounded-xl">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={user.user_metadata?.avatar_url || ""} />
                        <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white font-bold">
                          {getInitials()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold truncate">
                          {user.user_metadata?.fullname || "User"}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile Nav Links */}
                <nav className="flex-1 p-6 space-y-2">
                  <Link
                    href="/events"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 p-4 rounded-2xl hover:bg-purple-50 dark:hover:bg-purple-950/30 transition-colors"
                  >
                    <CalendarIcon className="w-5 h-5 text-purple-600" />
                    <span className="font-bold">Events</span>
                  </Link>
                  
                  {user && (
                    <>
                      <Link
                        href="/my-tickets"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 p-4 rounded-2xl hover:bg-purple-50 dark:hover:bg-purple-950/30 transition-colors"
                      >
                        <TicketIcon className="w-5 h-5 text-purple-600" />
                        <span className="font-bold">My Tickets</span>
                      </Link>
                      
                      <Link
                        href="/profile"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-3 p-4 rounded-2xl hover:bg-purple-50 dark:hover:bg-purple-950/30 transition-colors"
                      >
                        <UserIcon className="w-5 h-5 text-purple-600" />
                        <span className="font-bold">Profile</span>
                      </Link>

                      {!isOrganizerAnywhere && (
                        <Link
                          href="/organizations/create"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/50 dark:to-pink-950/50 border-2 border-purple-200 dark:border-purple-800"
                        >
                          <BuildingIcon className="w-5 h-5 text-purple-600" />
                          <span className="font-bold">Create Organization</span>
                        </Link>
                      )}
                    </>
                  )}

                  {!user && (
                    <div className="space-y-3 pt-4">
                      <Button asChild size="lg" className="w-full">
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

