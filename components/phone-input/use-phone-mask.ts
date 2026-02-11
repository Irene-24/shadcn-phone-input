import { AsYouType, CountryCode } from "libphonenumber-js";

export const usePhoneMask = (isoCountryCode?: string) => {
  const cleanValue = (value: string) => value.replaceAll(/\D/g, "");

  const formatValue = (value: string) => {
    if (!isoCountryCode) return value;
    return new AsYouType(isoCountryCode as CountryCode).input(value);
  };

  return { cleanValue, formatValue };
};
