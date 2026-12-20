// app/components/building/city-select.tsx
"use client";

import { CityOut } from "@/app/lib/location";

type Props = {
  cities: CityOut[];
  value: string;
  onChange: (value: string) => void;
  inputClass?: string;
  required?: boolean;
};

export function CitySelect({
  cities,
  value,
  onChange,
  inputClass,
  required,
}: Props) {
  return (
    <select
      required={required}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={inputClass}
    >
      <option value="">— انتخاب شهر —</option>
      {cities.map((c) => (
        <option key={c.id} value={c.id}>
          {c.name}
        </option>
      ))}
    </select>
  );
}
