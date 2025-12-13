"use client";

import { Card, CardContent } from "@/components/ui/card";
import { TrendingUpIcon, UsersIcon, DollarSignIcon, BarChart3Icon } from "lucide-react";
import { motion } from "framer-motion";

interface TrendingStatsProps {
  totalEvents: number;
  totalBookings: number;
  totalRevenue: number;
  avgCapacityUsage: number;
}

export function TrendingStats({
  totalEvents,
  totalBookings,
  totalRevenue,
  avgCapacityUsage,
}: TrendingStatsProps) {
  const stats = [
    {
      label: "Trending Events",
      value: totalEvents,
      icon: TrendingUpIcon,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      label: "Total Bookings",
      value: totalBookings.toLocaleString(),
      icon: UsersIcon,
      color: "text-pink-500",
      bgColor: "bg-pink-500/10",
    },
    {
      label: "Total Revenue",
      value: `$${(totalRevenue / 1000).toFixed(0)}k`,
      icon: DollarSignIcon,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      label: "Avg. Capacity",
      value: `${Math.round(avgCapacityUsage)}%`,
      icon: BarChart3Icon,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
  ];

  return (
    <div className="flex items-center justify-center gap-6 pt-8 flex-wrap">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
          >
            <Card className="backdrop-blur-xl bg-white/20 dark:bg-gray-900/20 border-white/30 hover:bg-white/30 transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-white/80 text-sm font-medium">
                      {stat.label}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}


