"use client";

import { ChangeEvent, forwardRef, useCallback, useRef } from "react";
import { Input } from "@/components/ui/input";
import { usePhoneMask } from "./use-phone-mask";
import { CountryCode, parsePhoneNumberFromString } from "libphonenumber-js";

interface PhoneNumberInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  isoCountryCode?: string;
  onValueChange?: (value: string) => void;
}

export const PhoneNumberInput = forwardRef<
  HTMLInputElement,
  PhoneNumberInputProps
>(({ isoCountryCode, onValueChange, value, onChange, ...props }, ref) => {
  const { formatValue, cleanValue } = usePhoneMask(isoCountryCode);
  const lastValueRef = useRef(value ?? "");

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const rawValue = e.target.value;
      const cleaned = cleanValue(rawValue);

      // Check if the previous value was valid
      const prevCleaned = cleanValue(lastValueRef.current.toString());
      const prevParsed = parsePhoneNumberFromString(
        prevCleaned,
        isoCountryCode as CountryCode,
      );
      const prevIsValid = prevParsed ? prevParsed.isValid() : false;

      // If previous value was valid and user is trying to add more, block it
      if (prevIsValid && cleaned.length > prevCleaned.length) {
        // Revert to last value
        e.target.value = formatValue(prevCleaned);
        return;
      }

      lastValueRef.current = cleaned;
      const formatted = formatValue(cleaned);
      e.target.value = formatted;
      onValueChange?.(formatted);
      onChange?.(e);
    },
    [formatValue, cleanValue, onChange, onValueChange],
  );

  return (
    <Input
      ref={ref}
      type="tel"
      inputMode="numeric"
      value={value}
      onChange={handleChange}
      className="tel-input"
      {...props}
    />
  );
});

PhoneNumberInput.displayName = "PhoneNumberInput";
