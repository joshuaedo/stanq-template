"use client";
import React, { useState, useEffect } from "react";

interface DateInfo {
  year: string;
  wish: string;
}

export const useDate = (): DateInfo => {
  const [today, setDate] = useState<Date | null>(null); // Empty until the page is in the browser, so server and browser agree

  useEffect(() => {
    setDate(new Date());
    const timer = setInterval(() => {
      // Creates an interval which will update the current data every minute
      // This will trigger a rerender every component that uses the useDate hook.
      setDate(new Date());
    }, 60 * 1000);
    return () => {
      clearInterval(timer); // Return a function to clear the timer so that it will stop being called on unmount
    };
  }, []);

  const year: string = `${(today ?? new Date()).getFullYear()}`;

  const hour: number = today?.getHours() ?? 0;
  const wish: string =
    !today ? "" : `Good ${
      (hour < 12 && "Morning") || (hour < 17 && "Afternoon") || "Ebening"
    } `;

  return {
    year,
    wish,
  };
};
