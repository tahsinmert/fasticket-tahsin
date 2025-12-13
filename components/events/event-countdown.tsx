"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";

interface EventCountdownProps {
  startDate: string;
  className?: string;
}

export function EventCountdown({ startDate, className }: EventCountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const eventDate = new Date(startDate).getTime();
      const difference = eventDate - now;

      if (difference <= 0) {
        setIsExpired(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      return { days, hours, minutes, seconds };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [startDate]);

  if (isExpired) {
    return (
      <Badge variant="destructive" className={className}>
        Event Started
      </Badge>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {timeLeft.days > 0 && (
        <div className="text-center">
          <div className="text-lg md:text-2xl font-bold text-white">
            {timeLeft.days}
          </div>
          <div className="text-xs text-white/80">Days</div>
        </div>
      )}
      <div className="text-center">
        <div className="text-lg md:text-2xl font-bold text-white">
          {String(timeLeft.hours).padStart(2, "0")}
        </div>
        <div className="text-xs text-white/80">Hours</div>
      </div>
      <div className="text-center">
        <div className="text-lg md:text-2xl font-bold text-white">
          {String(timeLeft.minutes).padStart(2, "0")}
        </div>
        <div className="text-xs text-white/80">Min</div>
      </div>
      <div className="text-center">
        <div className="text-lg md:text-2xl font-bold text-white">
          {String(timeLeft.seconds).padStart(2, "0")}
        </div>
        <div className="text-xs text-white/80">Sec</div>
      </div>
    </div>
  );
}


