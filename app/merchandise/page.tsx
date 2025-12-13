// Fasticket Merchandise Store - Premium Product Showcase

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/animations/fade-in";
import { SlideUp } from "@/components/animations/slide-up";
import { StaggerContainer, StaggerItem } from "@/components/animations/stagger-container";
import { MagneticHover } from "@/components/animations/magnetic-hover";
import { FloatingElement } from "@/components/animations/floating-elements";
import { GlowEffect } from "@/components/animations/glow-effect";
import { ProductCard } from "@/components/merchandise/product-card";
import { ProductFilters } from "@/components/merchandise/product-filters";
import Image from "next/image";
import { 
  ShoppingBagIcon,
  SparklesIcon,
  StarIcon,
  TrendingUpIcon,
  PackageIcon,
  AwardIcon,
  PaletteIcon,
  SmartphoneIcon,
  LaptopIcon,
  ShirtIcon,
  HeadphonesIcon,
  PlayIcon
} from "lucide-react";
import Link from "next/link";

// Product data - Fasticket Merchandise Collection
const products = [
  {
    id: "1",
    name: "Fasticket Smart Backpack",
    description: "Premium backpack with solar panel charging and USB port. Perfect for tech-savvy travelers and event-goers.",
    price: 129.99,
    originalPrice: 159.99,
    category: "bags",
    images: [
      "/fasticket_bag (1).png",
    ],
    rating: 4.9,
    reviews: 234,
    inStock: true,
    featured: true,
    tags: ["Solar Charging", "USB Port", "Premium"],
    colors: ["Dark Grey"],
    sizes: ["One Size"]
  },
  {
    id: "2",
    name: "Fasticket Premium Headphones",
    description: "High-quality over-ear headphones with premium sound and Fasticket branding. Perfect for music lovers.",
    price: 199.99,
    originalPrice: 249.99,
    category: "electronics",
    images: [
      "/fasticket_headphone (1).png",
    ],
    rating: 4.8,
    reviews: 187,
    inStock: true,
    featured: true,
    tags: ["Premium Sound", "Over-Ear", "Wireless"],
    colors: ["Silver", "Black"],
    sizes: ["One Size"]
  },
  {
    id: "3",
    name: "Fasticket Audio Set",
    description: "Complete audio collection featuring headphones, smart speaker, and charging case. The ultimate Fasticket experience.",
    price: 349.99,
    originalPrice: 449.99,
    category: "electronics",
    images: [
      "/fasticket_set (1).png",
    ],
    rating: 4.9,
    reviews: 156,
    inStock: true,
    featured: true,
    tags: ["Complete Set", "Premium", "Best Value"],
    colors: ["Silver"],
    sizes: ["Set"]
  },
  {
    id: "4",
    name: "Fasticket Smartwatch",
    description: "Modern smartwatch with Fasticket branding. Track your fitness, stay connected, and showcase your style.",
    price: 279.99,
    originalPrice: 329.99,
    category: "electronics",
    images: [
      "/fasticket_smartwatch (1).png",
    ],
    rating: 4.7,
    reviews: 203,
    inStock: true,
    featured: true,
    tags: ["Smart Features", "Fitness Tracking", "Premium"],
    colors: ["Silver", "Black"],
    sizes: ["One Size"]
  },
  {
    id: "5",
    name: "Fasticket Electric Car",
    description: "Premium electric vehicle with Fasticket branding. Sustainable, stylish, and built for the future of transportation.",
    price: 49999.99,
    originalPrice: 59999.99,
    category: "vehicles",
    images: [
      "/fasticket_car (1).png",
    ],
    rating: 4.9,
    reviews: 89,
    inStock: true,
    featured: true,
    tags: ["Electric", "Premium", "Sustainable"],
    colors: ["Silver", "Black", "White"],
    sizes: ["Standard"]
  },
  {
    id: "6",
    name: "Fasticket Electric Scooter",
    description: "Modern electric scooter with LED lights and Fasticket branding. Perfect for urban commuting and eco-friendly travel.",
    price: 899.99,
    originalPrice: 1199.99,
    category: "vehicles",
    images: [
      "/fasticket_scooter (1).png",
    ],
    rating: 4.8,
    reviews: 167,
    inStock: true,
    featured: true,
    tags: ["Electric", "LED Lights", "Urban"],
    colors: ["Silver", "Black"],
    sizes: ["One Size"]
  }
];

const categories = [
  { id: "all", name: "All Products", iconName: "Package", count: products.length },
  { id: "bags", name: "Bags", iconName: "Package", count: products.filter(p => p.category === "bags").length },
  { id: "electronics", name: "Electronics", iconName: "Headphones", count: products.filter(p => p.category === "electronics").length },
  { id: "vehicles", name: "Vehicles", iconName: "Package", count: products.filter(p => p.category === "vehicles").length },
];

interface PageProps {
  searchParams: Promise<{
    category?: string;
    search?: string;
    sort?: string;
    featured?: string;
  }>;
}

export default async function MerchandisePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const category = params.category || "all";
  const search = params.search || "";
  const sort = params.sort || "featured";
  const featuredOnly = params.featured === "true";

  // Filter products
  let filteredProducts = products;

  // Category filter
  if (category !== "all") {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }

  // Search filter
  if (search) {
    const searchLower = search.toLowerCase();
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(searchLower) ||
      p.description.toLowerCase().includes(searchLower) ||
      p.tags.some(tag => tag.toLowerCase().includes(searchLower))
    );
  }

  // Featured filter
  if (featuredOnly) {
    filteredProducts = filteredProducts.filter(p => p.featured);
  }

  // Sort products
  if (sort === "price-asc") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sort === "rating") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  } else if (sort === "reviews") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.reviews - a.reviews);
  } else {
    // Featured first
    filteredProducts = [...filteredProducts].sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    });
  }

  const featuredProducts = products.filter(p => p.featured);
  const stats = {
    totalProducts: products.length,
    categories: categories.length - 1,
    averageRating: (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(1),
    totalReviews: products.reduce((sum, p) => sum + p.reviews, 0),
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image 
            src="/ticket-image.png"
            alt="Merchandise Hero Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/90 via-pink-500/90 to-orange-500/90 dark:from-purple-900/90 dark:via-pink-900/90 dark:to-orange-900/90"></div>
        </div>
        <div className="absolute inset-0 overflow-hidden">
          <FloatingElement delay={0} duration={4} distance={30}>
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          </FloatingElement>
          <FloatingElement delay={2} duration={5} distance={25}>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          </FloatingElement>
        </div>

        <div className="container mx-auto max-w-7xl px-4 py-20 md:py-32 relative z-10">
          <FadeIn delay={0.1}>
            <div className="text-center space-y-6">
              <FloatingElement delay={0} duration={3}>
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-lg px-4 py-2 rounded-full border border-white/30">
                  <ShoppingBagIcon className="w-4 h-4 text-white" />
                  <span className="text-white text-sm font-medium">Official Fasticket Store</span>
                </div>
              </FloatingElement>
              
              <SlideUp delay={0.2}>
                <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight">
                  Fasticket
                  <br />
                  <span className="bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
                    Merchandise
                  </span>
                </h1>
              </SlideUp>
              
              <FadeIn delay={0.3}>
                <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light">
                  Show your love for Fasticket with our premium collection of branded products
                </p>
              </FadeIn>

              {/* Video Button */}
              <FadeIn delay={0.35}>
                <div className="pt-6">
                  <Link href="/video">
                    <Button 
                      size="lg" 
                      className="bg-white/20 hover:bg-white/30 text-white border-2 border-white/30 backdrop-blur-lg font-medium px-8 py-6 text-lg group transition-all duration-300"
                    >
                      <PlayIcon className="w-6 h-6 mr-2 group-hover:scale-110 transition-transform" fill="white" />
                      Watch Fasticket Video
                    </Button>
                  </Link>
                </div>
              </FadeIn>

              {/* Stats */}
              <FadeIn delay={0.4}>
                <div className="flex items-center justify-center gap-8 pt-8 flex-wrap">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-white">{stats.totalProducts}+</div>
                    <div className="text-white/80 text-sm">Products</div>
                  </div>
                  <div className="w-px h-12 bg-white/30"></div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-white">{stats.categories}</div>
                    <div className="text-white/80 text-sm">Categories</div>
                  </div>
                  <div className="w-px h-12 bg-white/30"></div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-white">{stats.averageRating}★</div>
                    <div className="text-white/80 text-sm">Avg Rating</div>
                  </div>
                  <div className="w-px h-12 bg-white/30"></div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-white">{stats.totalReviews}+</div>
                    <div className="text-white/80 text-sm">Reviews</div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </FadeIn>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" 
                  fill="currentColor" 
                  className="text-background" />
          </svg>
        </div>
      </div>

      <div className="container mx-auto max-w-[1600px] px-4 md:px-8 lg:px-12 -mt-8 relative z-20 pb-32">
        {/* Filters */}
        <FadeIn delay={0.2}>
          <div className="mb-12">
            <ProductFilters 
              currentCategory={category}
              currentSort={sort}
              currentSearch={search}
              categories={categories}
            />
          </div>
        </FadeIn>

        {/* Featured Products Section */}
        {featuredProducts.length > 0 && category === "all" && !search && (
          <FadeIn delay={0.3}>
            <div className="mb-16">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <StarIcon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-4xl font-bold">Featured Products</h2>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  Best Sellers
                </Badge>
              </div>
              
              <div className="space-y-8 md:space-y-16 lg:space-y-24">
                {featuredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            </div>
          </FadeIn>
        )}

        {/* All Products Section */}
        <FadeIn delay={0.4}>
          <div className="mb-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-bold">
                  {category !== "all" 
                    ? categories.find(c => c.id === category)?.name || "Products"
                    : "All Products"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"} found
                </p>
              </div>
              <Badge variant="secondary" className="text-lg px-4 py-2">
                {filteredProducts.length} Items
              </Badge>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-muted rounded-full mb-4">
                  <PackageIcon className="w-10 h-10 text-muted-foreground" />
                </div>
                <p className="text-2xl font-semibold mb-2">No products found</p>
                <p className="text-muted-foreground">Try adjusting your filters or search query</p>
              </div>
            ) : (
              <div className="space-y-8 md:space-y-16 lg:space-y-24">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            )}
          </div>
        </FadeIn>

        {/* Bottom CTA */}
        <FadeIn delay={0.5}>
          <div className="mt-20 mb-20 relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-12 text-center">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptLTEyIDBjMy4zMTQgMCA2IDIuNjg2IDYgNnMtMi42ODYgNi02IDYtNi0yLjY4Ni02LTYgMi42ODYtNiA2LTZ6IiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>
            
            <div className="relative z-10 space-y-4">
              <h3 className="text-4xl font-black text-white">Love Fasticket?</h3>
              <p className="text-xl text-white/90">Show your support with our premium merchandise collection</p>
              <div className="pt-4">
                <GlowEffect color="rgba(255, 255, 255, 0.3)">
                  <Button size="lg" className="bg-white text-purple-600 hover:bg-white/90">
                    <SparklesIcon className="w-5 h-5 mr-2" />
                    Explore Collection
                  </Button>
                </GlowEffect>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}

