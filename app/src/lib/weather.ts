import { Sun, Cloud, CloudSun, CloudFog, CloudDrizzle, CloudRain, CloudSnow, CloudLightning, type LucideIcon } from "lucide-react";

export type DayForecast = {
  date: string;
  high: number;
  low: number;
  code: number;
};

export async function getWeather(
  lat: number,
  lng: number,
  days = 5
): Promise<DayForecast[] | null> {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto&forecast_days=${days}`;
    const res = await fetch(url, { next: { revalidate: 1800 } });
    if (!res.ok) return null;
    const data = await res.json();
    const { time, temperature_2m_max, temperature_2m_min, weathercode } = data.daily;
    return time.map((date: string, i: number) => ({
      date,
      high: Math.round(temperature_2m_max[i]),
      low: Math.round(temperature_2m_min[i]),
      code: weathercode[i],
    }));
  } catch {
    return null;
  }
}

export function weatherIcon(code: number): { icon: LucideIcon; label: string } {
  if (code === 0) return { icon: Sun, label: "Clear" };
  if ([1, 2].includes(code)) return { icon: CloudSun, label: "Partly cloudy" };
  if (code === 3) return { icon: Cloud, label: "Overcast" };
  if ([45, 48].includes(code)) return { icon: CloudFog, label: "Fog" };
  if ([51, 53, 55, 56, 57].includes(code)) return { icon: CloudDrizzle, label: "Drizzle" };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { icon: CloudRain, label: "Rain" };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { icon: CloudSnow, label: "Snow" };
  if ([95, 96, 99].includes(code)) return { icon: CloudLightning, label: "Storms" };
  return { icon: Cloud, label: "—" };
}
