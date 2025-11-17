import React from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import SectionHeader from "./header-sub-form-comp/section-header";

const BoostBudget = () => {
  const currencies = [
    "USD",
    "EUR",
    "GBP",
    "AUD",
    "ARS",
    "CAD",
    "CZK",
    "HUF",
    "INR",
    "ISK",
  ];

  return (
    <div className="py-4 px-2 bg-background text-foreground">
      <SectionHeader
        title="Boost budget"
        description="Set a budget for your post. This value is for informative purposes only."
      />

      <div className="flex items-center space-x-2">
        <div className="flex-1">
          <Input
            type="number"
            defaultValue="0.00"
            className="bg-muted border-0"
          />
        </div>

        <div className="w-32">
          <Select defaultValue="USD">
            <SelectTrigger className="bg-muted border-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {currencies.map((currency) => (
                <SelectItem key={currency} value={currency}>
                  {currency}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default BoostBudget;
