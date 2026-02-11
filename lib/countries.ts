import countries from "@/lib/countries.json";

export interface Country {
  name: string;
  dial_code: string;
  code: string;
  flag: string;
}

export const COUNTRIES: Country[] = countries as Country[];
