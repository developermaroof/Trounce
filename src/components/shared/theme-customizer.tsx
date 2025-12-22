"use client";

import * as React from "react";
import { Palette, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ColorPicker } from "./color-picker";
import { useCustomTheme } from "@/hooks/use-custom-theme";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ThemeCustomizer() {
  const { customColors, updateCustomColors, resetCustomColors } =
    useCustomTheme();

  // Default colors from globals.css (light theme)
  const defaultColors = {
    primary: "#8b5cf6",
    primaryForeground: "#ffffff",
    background: "#fefefe",
    foreground: "#000000",
    secondary: "#f3f4f6",
    secondaryForeground: "#1f2937",
    accent: "#f0e7ff",
    accentForeground: "#6d28d9",
    muted: "#f7f7f7",
    mutedForeground: "#707070",
    border: "#e5e7eb",
    ring: "#000000",
  };

  // Get current color or default
  const getColor = (key: keyof typeof defaultColors) => {
    return customColors[key] || defaultColors[key];
  };

  const handleColorChange = (
    key: keyof typeof defaultColors,
    color: string
  ) => {
    updateCustomColors({ [key]: color });
  };

  const handleReset = () => {
    resetCustomColors();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Customize theme">
          <Palette className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Customize theme</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Customize Theme</DialogTitle>
          <DialogDescription>
            Choose your own colors to personalize your experience. Changes are
            saved automatically.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <Tabs defaultValue="primary" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="primary">Primary</TabsTrigger>
              <TabsTrigger value="background">Background</TabsTrigger>
              <TabsTrigger value="accent">Accent</TabsTrigger>
            </TabsList>

            <TabsContent value="primary" className="space-y-4 mt-4">
              <div className="space-y-4">
                <ColorPicker
                  label="Primary Color"
                  value={getColor("primary")}
                  onChange={(color) => handleColorChange("primary", color)}
                />
                <ColorPicker
                  label="Primary Text"
                  value={getColor("primaryForeground")}
                  onChange={(color) =>
                    handleColorChange("primaryForeground", color)
                  }
                />
              </div>
            </TabsContent>

            <TabsContent value="background" className="space-y-4 mt-4">
              <div className="space-y-4">
                <ColorPicker
                  label="Background"
                  value={getColor("background")}
                  onChange={(color) => handleColorChange("background", color)}
                />
                <ColorPicker
                  label="Foreground Text"
                  value={getColor("foreground")}
                  onChange={(color) => handleColorChange("foreground", color)}
                />
                <Separator />
                <ColorPicker
                  label="Secondary Background"
                  value={getColor("secondary")}
                  onChange={(color) => handleColorChange("secondary", color)}
                />
                <ColorPicker
                  label="Secondary Text"
                  value={getColor("secondaryForeground")}
                  onChange={(color) =>
                    handleColorChange("secondaryForeground", color)
                  }
                />
                <Separator />
                <ColorPicker
                  label="Muted Background"
                  value={getColor("muted")}
                  onChange={(color) => handleColorChange("muted", color)}
                />
                <ColorPicker
                  label="Muted Text"
                  value={getColor("mutedForeground")}
                  onChange={(color) =>
                    handleColorChange("mutedForeground", color)
                  }
                />
              </div>
            </TabsContent>

            <TabsContent value="accent" className="space-y-4 mt-4">
              <div className="space-y-4">
                <ColorPicker
                  label="Accent Color"
                  value={getColor("accent")}
                  onChange={(color) => handleColorChange("accent", color)}
                />
                <ColorPicker
                  label="Accent Text"
                  value={getColor("accentForeground")}
                  onChange={(color) =>
                    handleColorChange("accentForeground", color)
                  }
                />
                <Separator />
                <ColorPicker
                  label="Border Color"
                  value={getColor("border")}
                  onChange={(color) => handleColorChange("border", color)}
                />
                <ColorPicker
                  label="Focus Ring"
                  value={getColor("ring")}
                  onChange={(color) => handleColorChange("ring", color)}
                />
              </div>
            </TabsContent>
          </Tabs>

          <Separator />

          <div className="flex justify-end">
            <Button variant="outline" onClick={handleReset} className="gap-2">
              <RotateCcw className="h-4 w-4" />
              Reset to Default
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

