"use client";

import { useState } from "react";
import { PhoneInput } from "@/components/phone-input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { CountryCode, parsePhoneNumberFromString } from "libphonenumber-js";

export default function Page() {
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("NG"); // Default ISO code

  const parsed = parsePhoneNumberFromString(phone, country as CountryCode);

  const [events, setEvents] = useState<
    Array<{ type: string; message: string; time: string }>
  >([]);

  const getEventStyles = (type: string) => {
    const styles: Record<string, { border: string; bg: string; text: string }> =
      {
        onChange: {
          border: "border-purple-400",
          bg: "bg-purple-50",
          text: "text-purple-700",
        },
        onCountryChange: {
          border: "border-green-400",
          bg: "bg-green-50",
          text: "text-green-700",
        },
        onPhoneChange: {
          border: "border-blue-400",
          bg: "bg-blue-50",
          text: "text-blue-700",
        },
      };
    return styles[type] || styles.onChange;
  };

  const addEvent = (type: string, message: string) => {
    const time = new Date().toLocaleTimeString();
    setEvents((prev) => [{ type, message, time }, ...prev.slice(0, 9)]);
  };

  return (
    <div className="flex min-h-screen gap-4 bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>International Phone Input</CardTitle>
          <CardDescription>
            Select your country and enter your phone number
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <PhoneInput
            value={phone}
            defaultCountry={country}
            onCountryChange={({ countryCode, countryName }) => {
              setCountry(countryCode);
              setPhone("");
              addEvent(
                "onCountryChange",
                `Country changed to ${countryName} (${countryCode})`,
              );
            }}
            onPhoneChange={({ phoneNumber }) => {
              setPhone(phoneNumber);
              addEvent("onPhoneChange", `Phone: ${phoneNumber}`);
            }}
          />

          <PhoneInput
            compact="dial_code"
            value={phone}
            defaultCountry={country}
            onCountryChange={({ countryCode, countryName }) => {
              setCountry(countryCode);
              setPhone("");
              addEvent(
                "onCountryChange",
                `Country changed to ${countryName} (${countryCode})`,
              );
            }}
            onPhoneChange={({ phoneNumber }) => {
              setPhone(phoneNumber);
              addEvent("onPhoneChange", `Phone: ${phoneNumber}`);
            }}
          />

          <PhoneInput
            compact="flag"
            defaultCountry={country}
            value={phone}
            onCountryChange={({ countryCode, countryName }) => {
              setCountry(countryCode);
              setPhone("");
              addEvent(
                "onCountryChange",
                `Country changed to ${countryName} (${countryCode})`,
              );
            }}
            onPhoneChange={({ phoneNumber }) => {
              setPhone(phoneNumber);
              addEvent("onPhoneChange", `Phone: ${phoneNumber}`);
            }}
          />

          <PhoneInput
            compact="code"
            value={phone}
            defaultCountry={country}
            onCountryChange={({ countryCode, countryName }) => {
              setCountry(countryCode);
              setPhone("");
              addEvent(
                "onCountryChange",
                `Country changed to ${countryName} (${countryCode})`,
              );
            }}
            onPhoneChange={({ phoneNumber }) => {
              setPhone(phoneNumber);
              addEvent("onPhoneChange", `Phone: ${phoneNumber}`);
            }}
          />

          <PhoneInput
            compact="name"
            value={phone}
            defaultCountry={country}
            onCountryChange={({ countryCode, countryName }) => {
              setCountry(countryCode);
              setPhone("");
              addEvent(
                "onCountryChange",
                `Country changed to ${countryName} (${countryCode})`,
              );
            }}
            onPhoneChange={({ phoneNumber }) => {
              setPhone(phoneNumber);
              addEvent("onPhoneChange", `Phone: ${phoneNumber}`);
            }}
          />

          <br />

          <div className="mt-4">
            <p>International: {parsed ? parsed.formatInternational() : ""}</p>
            <p>National: {parsed ? parsed.formatNational() : ""}</p>
            <p> E.164: {parsed ? parsed.format("E.164") : ""} </p>
            <p>
              {" "}
              National (no spaces):{" "}
              {parsed
                ? parsed.formatNational().replaceAll(/\s+/g, "")
                : ""}{" "}
            </p>
          </div>

          <div>
            <div>Valid: {parsed?.isValid() ? "Yes" : "No"}</div>
            <div>Possible: {parsed?.isPossible() ? "Yes" : "No"}</div>
          </div>
        </CardContent>
      </Card>

      <Card className="w-full max-w-md max-h-96 overflow-hidden flex flex-col">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Event Log</CardTitle>
          <CardDescription>Real-time callbacks</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto space-y-2">
          {events.length === 0 ? (
            <p className="text-sm text-slate-500 italic">
              Change country or type to see events...
            </p>
          ) : (
            events.map((event, idx) => {
              const styles = getEventStyles(event.type);
              return (
                <div
                  key={idx}
                  className={`text-xs border-l-2 ${styles.border} ${styles.bg} p-2 rounded`}
                >
                  <div className={`font-mono ${styles.text} font-semibold`}>
                    {event.type}
                  </div>
                  <div className="text-slate-700">{event.message}</div>
                  <div className="text-slate-500 text-xs mt-1">
                    {event.time}
                  </div>
                </div>
              );
            })
          )}
        </CardContent>
      </Card>
    </div>
  );
}
