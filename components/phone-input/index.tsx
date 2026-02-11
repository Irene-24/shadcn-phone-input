"use client";

import { useState, useCallback, useEffect } from "react";
import { COUNTRIES, Country } from "@/lib/countries";
import { CountrySelector } from "./country-selector";
import { PhoneNumberInput } from "./phone-number-input";
import { cn } from "@/lib/utils";

interface PhoneInputProps {
  value?: string;
  onCountryChange?: ({
    countryCode,
    countryName,
  }: {
    countryCode: string;
    countryName: string;
  }) => void;
  onPhoneChange?: ({ phoneNumber }: { phoneNumber: string }) => void;
  defaultCountry?: string;
  id?: string;
  compact?: "dial_code" | "code" | "flag" | "name";
  className?: string;
}

export const PhoneInput = ({
  value = "",
  onCountryChange,
  onPhoneChange,
  defaultCountry = "NG",
  id = "phone-input",
  compact,
  className = "",
}: PhoneInputProps) => {
  const [countryCode, setCountryCode] = useState<string>(defaultCountry);
  const [phoneNumber, setPhoneNumber] = useState(value);

  const selectedCountry = COUNTRIES.find(
    (c: Country) => c.code === countryCode,
  );

  const handleCountryChange = useCallback(
    (country: Country) => {
      setCountryCode(country.code);
      onCountryChange?.({
        countryCode: country.code,
        countryName: country.name,
      });
    },
    [onCountryChange],
  );

  const handlePhoneChange = useCallback(
    (newValue: string) => {
      setPhoneNumber(newValue);
      onPhoneChange?.({ phoneNumber: newValue });
    },
    [onPhoneChange],
  );

  useEffect(() => {
    setPhoneNumber(value);
  }, [value]);

  useEffect(() => {
    setCountryCode(defaultCountry);
  }, [defaultCountry]);

  return (
    <div className={cn(`flex flex-col gap-2`, className)}>
      <div className="flex gap-3">
        <CountrySelector
          countries={COUNTRIES}
          value={selectedCountry?.code || ""}
          onChange={handleCountryChange}
          compact={compact}
        />
        <PhoneNumberInput
          id={id}
          isoCountryCode={selectedCountry?.code}
          value={phoneNumber}
          onValueChange={handlePhoneChange}
          className="flex-1"
        />
      </div>
    </div>
  );
};

export { CountrySelector } from "./country-selector";
export { PhoneNumberInput } from "./phone-number-input";
export type { PhoneInputProps };
