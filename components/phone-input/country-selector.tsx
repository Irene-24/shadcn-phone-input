"use client";

import { useState } from "react";
import { Country } from "@/lib/countries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCountrySelect } from "./use-country-select";
import { useCountryFilter } from "./use-country-filter";

interface CountrySelectorProps {
  countries: Country[];
  value: string;
  onChange: (country: Country) => void;
  compact?: "dial_code" | "code" | "flag" | "name";
}

export function CountrySelector({
  countries,
  value,
  onChange,
  compact,
}: CountrySelectorProps) {
  const [open, setOpen] = useState(false);
  const { selected, handleSelect, selectedCountry } = useCountrySelect({
    countries,
    value,
    onChange,
  });
  const { filter, setFilter, filteredList } = useCountryFilter(countries);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn("w-fit tel-trigger justify-between bg-transparent")}
        >
          {compact === "flag" && (
            <span className="text-lg">{selectedCountry?.flag}</span>
          )}

          {compact === "dial_code" && (
            <span className="text-xs font-mono">
              {selectedCountry?.dial_code}
            </span>
          )}

          {compact === "code" && (
            <span className="text-xs font-mono">{selectedCountry?.code}</span>
          )}
          {compact === "name" && (
            <span className="text-xs">{selectedCountry?.name}</span>
          )}

          {!compact && (
            <>
              <span className="text-lg">{selectedCountry?.flag}</span>
              <span className="text-xs font-mono">
                ({selectedCountry?.dial_code})
              </span>
            </>
          )}
          <ChevronsUpDown className="ml-auto h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[280px] p-0" align="start">
        <div className="border-b p-3">
          <Input
            placeholder="Search country..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="h-8"
          />
        </div>
        <ScrollArea className="h-[250px]">
          {filteredList.length === 0 ? (
            <div className="py-6 text-center text-sm text-muted-foreground">
              No countries found.
            </div>
          ) : (
            <div className="flex flex-col gap-0.5 p-1 ">
              {filteredList.map((country) => (
                <button
                  key={country.code}
                  onClick={() => {
                    handleSelect(country.code);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex select-none items-center  gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground",
                    selected === country.code &&
                      "bg-accent text-accent-foreground",
                  )}
                >
                  <Check
                    className={cn(
                      "size-3",
                      selected === country.code ? "opacity-100" : "opacity-0",
                    )}
                  />

                  <span className="text-base">{country.flag}</span>
                  <span className="flex-1 text-start">
                    <span className="text-sm">({country.dial_code})</span>{" "}
                    {country.name}
                  </span>
                  <span className="text-xs  font-mono text-muted-foreground">
                    {country.code}
                  </span>
                </button>
              ))}
            </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
