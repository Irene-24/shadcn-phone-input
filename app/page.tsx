"use client";

import { useState } from "react";
import { PhoneInput } from "@/components/phone-input";
import { CodeBlock } from "@/components/code-block";
import { PropsTable } from "@/components/props-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CountryCode, parsePhoneNumberFromString } from "libphonenumber-js";

const phoneInputProps = [
  {
    name: "value",
    type: "string",
    default: '""',
    description: "The phone number value (controlled).",
  },
  {
    name: "defaultCountry",
    type: "string",
    default: '"NG"',
    description: "The default country ISO code.",
  },
  {
    name: "onCountryChange",
    type: "function",
    description: "Callback when country changes.",
  },
  {
    name: "onPhoneChange",
    type: "function",
    description: "Callback when phone number changes.",
  },
  {
    name: "compact",
    type: '"flag" | "dial_code" | "code" | "name"',
    description: "Display mode for country selector.",
  },
  { name: "className", type: "string", description: "Additional CSS classes." },
];

const VARIANTS = [
  { id: "default", name: "Default", compact: undefined },
  { id: "dial_code", name: "Dial Code", compact: "dial_code" },
  { id: "flag", name: "Flag", compact: "flag" },
  { id: "code", name: "Code", compact: "code" },
  { id: "name", name: "Name", compact: "name" },
];

export default function Page() {
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("NG");
  const [events, setEvents] = useState<
    Array<{ type: string; message: string; time: string }>
  >([]);

  const parsed = parsePhoneNumberFromString(phone, country as CountryCode);

  const addEvent = (type: string, message: string) => {
    const time = new Date().toLocaleTimeString();
    setEvents((prev) => [{ type, message, time }, ...prev.slice(0, 9)]);
  };

  const getEventStyles = (type: string) => {
    const styles: Record<string, { border: string; bg: string; text: string }> =
      {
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
    return (
      styles[type] || {
        border: "border-slate-400",
        bg: "bg-slate-50",
        text: "text-slate-700",
      }
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      {/* Header Section */}
      <header className="max-w-3xl mx-auto mb-12 text-center">
        <h1 className="text-4xl font-bold mb-4">🌍 Phone Input Demo</h1>
        <p className="text-lg text-muted-foreground">
          A customizable international phone input component with country
          selector, formatting, and validation.
        </p>
      </header>

      <main className="max-w-6xl mx-auto w-full space-y-12">
        {/* Top Section: Props Table */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">API Reference</h2>
          <PropsTable props={phoneInputProps} />
        </section>

        {/* Bottom Section: Examples and Logs */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Main Example Card with Tabs */}
          <Card className="lg:col-span-2 shadow-lg">
            <CardHeader>
              <CardTitle>Interactive Examples</CardTitle>
              <CardDescription>
                Switch between different compact modes to see the behavior.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="default" className="w-full">
                <TabsList className="grid w-full grid-cols-5 mb-8">
                  {VARIANTS.map((v) => (
                    <TabsTrigger key={v.id} value={v.id}>
                      {v.name}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {VARIANTS.map((v) => (
                  <TabsContent key={v.id} value={v.id} className="space-y-6">
                    <div className="p-6 border rounded-lg bg-white/50">
                      <PhoneInput
                        compact={v.compact as any}
                        value={phone}
                        defaultCountry={country}
                        onCountryChange={({ countryCode, countryName }) => {
                          setCountry(countryCode);
                          setPhone("");
                          addEvent(
                            "onCountryChange",
                            `Country: ${countryName} (${countryCode})`,
                          );
                        }}
                        onPhoneChange={({ phoneNumber }) => {
                          setPhone(phoneNumber);
                          addEvent("onPhoneChange", `Phone: ${phoneNumber}`);
                        }}
                      />
                    </div>

                    <CodeBlock
                      code={`<PhoneInput
  value={phone}${v.compact ? `\n  compact="${v.compact}"` : ""}
  defaultCountry="${country}"
  onCountryChange={({ countryCode, countryName }) => {
    setCountry(countryCode);
    setPhone("");
    addEvent("onCountryChange", \`Country: \${countryName} (\${countryCode})\`);
  }}
  onPhoneChange={({ phoneNumber }) => {
    setPhone(phoneNumber);
    addEvent("onPhoneChange", \`Phone: \${phoneNumber}\`);
  }}
/>`}
                    />
                  </TabsContent>
                ))}
              </Tabs>

              {/* Data Output Footer */}
              <div className="mt-8 pt-8 border-t grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="font-bold text-sm uppercase text-slate-500 tracking-wider">
                    Format Parsed
                  </h3>
                  <div className="text-sm space-y-1 font-mono bg-slate-50 p-3 rounded border">
                    <p>
                      <span className="text-slate-400">Intl:</span>{" "}
                      {parsed?.formatInternational() || "---"}
                    </p>

                    <p>
                      <span className="text-slate-400">E.164:</span>{" "}
                      {parsed?.format("E.164") || "---"}
                    </p>
                    <p>
                      <span className="text-slate-400">National:</span>{" "}
                      {parsed?.formatNational() || "---"}
                    </p>

                    <p>
                      <span className="text-slate-400">
                        National (no spaces):
                      </span>{" "}
                      {parsed?.formatNational().replaceAll(/\s/g, "") || "---"}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-sm uppercase text-slate-500 tracking-wider">
                    Validation
                  </h3>
                  <div className="flex gap-4">
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${parsed?.isValid() ? "bg-green-100 border-green-200 text-green-700" : "bg-slate-100 text-slate-400"}`}
                    >
                      Valid: {parsed?.isValid() ? "YES" : "NO"}
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${parsed?.isPossible() ? "bg-blue-100 border-blue-200 text-blue-700" : "bg-slate-100 text-slate-400"}`}
                    >
                      Possible: {parsed?.isPossible() ? "YES" : "NO"}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Side Event Log */}
          <Card className="h-[600px] flex flex-col shadow-lg">
            <CardHeader className="bg-slate-50/50 border-b">
              <CardTitle className="text-base">Event Log</CardTitle>
              <CardDescription>Real-time callback stream</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-4 space-y-3">
              {events.length === 0 ? (
                <p className="text-sm text-slate-500 italic text-center py-10">
                  Interact with the input to see logs...
                </p>
              ) : (
                events.map((event, idx) => {
                  const styles = getEventStyles(event.type);
                  return (
                    <div
                      key={idx}
                      className={`text-xs border-l-4 ${styles.border} ${styles.bg} p-3 rounded-r shadow-sm`}
                    >
                      <div
                        className={`font-mono ${styles.text} font-bold mb-1`}
                      >
                        {event.type}
                      </div>
                      <div className="text-slate-700 font-medium">
                        {event.message}
                      </div>
                      <div className="text-slate-400 text-[10px] mt-2">
                        {event.time}
                      </div>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
