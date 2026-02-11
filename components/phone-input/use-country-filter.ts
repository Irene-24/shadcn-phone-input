"use client";

import { useState, useCallback, useEffect } from "react";

import { matchSorter } from "match-sorter";

type Country = {
  name: string;
  dial_code: string;
  code: string;
  flag: string;
};

export const useCountryFilter = (countries: Country[]) => {
  const [filteredList, setFilteredList] = useState(countries);
  const [query, setQuery] = useState("");

  useEffect(() => {
    setFilteredList(countries);
  }, [countries]);

  const setFilter = useCallback(
    (value: string) => {
      setQuery(value);
      if (value === "") {
        setFilteredList(countries);
      } else {
        // Use matchSorter for fuzzy search
        const filtered = matchSorter(countries, value, {
          keys: ["name", "code", "dial_code"],
          threshold: matchSorter.rankings.CONTAINS, // Optional: adjust strictness
        });
        setFilteredList(filtered);
      }
    },
    [countries],
  );

  return { filter: query, setFilter, filteredList };
};
