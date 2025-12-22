"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface ColorPickerProps {
  label?: string;
  value: string;
  onChange: (color: string) => void;
  className?: string;
}

export function ColorPicker({
  label,
  value,
  onChange,
  className,
}: ColorPickerProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && <Label className="text-sm font-medium">{label}</Label>}
      <div className="flex items-center gap-3">
        <div
          className="w-12 h-12 rounded-md border-2 border-border cursor-pointer shadow-sm"
          style={{ backgroundColor: value }}
          onClick={() => {
            const input = document.getElementById(`color-picker-${label}`);
            input?.click();
          }}
        />
        <Input
          id={`color-picker-${label}`}
          type="color"
          value={value}
          onChange={handleChange}
          className="w-24 h-10 cursor-pointer"
        />
        <Input
          type="text"
          value={value}
          onChange={handleChange}
          className="flex-1 font-mono text-sm"
          placeholder="#000000"
        />
      </div>
    </div>
  );
}

