"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const postOptions = [
  { key: "now", label: "Post now" },
  { key: "schedule", label: "Schedule for later" },
] as const;

type Mode = (typeof postOptions)[number]["key"];

const Planning = () => {
  const [mode, setMode] = useState<Mode>("now");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState<string>("");

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {postOptions.map((option) => (
          <Button
            key={option.key}
            variant={mode === option.key ? "default" : "outline"}
            onClick={() => setMode(option.key)}
          >
            {option.label}
          </Button>
        ))}
      </div>

      {mode === "schedule" && (
        <div className="space-y-4 flex">
          {/* Date Picker */}
          <div className="flex flex-col space-y-2 w-full mr-2">
            <label className="text-sm font-medium">Select Date</label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  {date ? format(date, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={setDate} />
              </PopoverContent>
            </Popover>
          </div>

          {/* Time Input */}
          <div className="flex flex-col space-y-2 w-full">
            <label className="text-sm font-medium">Select Time</label>
            <Input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Planning;
