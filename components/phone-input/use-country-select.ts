"use client";

import { useState, useCallback, useEffect, useMemo } from "react";

import { Country } from "@/lib/countries";

interface Props {
  countries: Country[];
  value: string;
  onChange: (country: Country) => void;
}

export const useCountrySelect = ({ countries, value, onChange }: Props) => {
  const [selected, setSelected] = useState(value);

  useEffect(() => {
    setSelected(value);
  }, [value]);

  const handleSelect = useCallback(
    (code: string) => {
      const country = countries.find((c) => c.code === code);
      if (country) {
        setSelected(code);
        onChange(country);
      }
    },
    [onChange, countries],
  );

  const selectedCountry = useMemo(
    () => countries.find(({ code }) => code === selected),
    [countries, selected],
  );

  return {
    selected,
    handleSelect,
    selectedCountry,
  };
};
