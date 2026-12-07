import { computeWbgtLiljegren, getDayOfYear } from "@/lib/wbgt-physics";
import type { HeatmapMatrix12x12, MonthlyHourly24h } from "@/types/teduh";

export interface HourlyThermalPoint {
  hour: number;
  label: string;
  ta: number;
  rh: number;
  sw: number;
  ws: number;
  wbgtOut: number;
  wbgtShade: number;
}

export interface LiveForecastBundle {
  source: "live-open-meteo" | "offline-nasa-2024";
  sourceLabel: string;
  fetchedAtLabel: string;
  dateLabel: string;
  hourly24: HourlyThermalPoint[];
  currentHour: number;
}

interface OpenMeteoResponse {
  hourly?: {
    time: string[];
    temperature_2m: number[];
    relative_humidity_2m: number[];
    shortwave_radiation: number[];
    wind_speed_10m: number[];
  };
}

/**
 * Fetches today's hourly forecast from keyless, CORS-enabled Open-Meteo API
 * and computes exact Liljegren/Stull WBGT client-side.
 * Gracefully falls back to verified NASA POWER 2024 monthly climatology if offline or timed out.
 */
export async function fetchLiveOrFallbackWbgt(opts: {
  lat: number;
  lon: number;
  fallback24h?: MonthlyHourly24h;
  fallbackHeatmap?: HeatmapMatrix12x12;
  timeoutMs?: number;
}): Promise<LiveForecastBundle> {
  const now = new Date();
  const currentHour = Math.min(23, Math.max(0, now.getHours()));
  const monthIdx = now.getMonth(); // 0..11
  const doy = getDayOfYear(now);
  const dateLabel = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), opts.timeoutMs ?? 3800);

  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${opts.lat.toFixed(4)}&longitude=${opts.lon.toFixed(4)}` +
      `&hourly=temperature_2m,relative_humidity_2m,shortwave_radiation,wind_speed_10m` +
      `&wind_speed_unit=ms&forecast_days=1&timezone=auto`;

    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as OpenMeteoResponse;

    if (!data.hourly || data.hourly.time.length < 24) {
      throw new Error("Incomplete Open-Meteo hourly array");
    }

    const hourly24: HourlyThermalPoint[] = [];
    for (let hr = 0; hr < 24; hr += 1) {
      const ta = Number(data.hourly.temperature_2m[hr] ?? 28);
      const rh = Number(data.hourly.relative_humidity_2m[hr] ?? 75);
      const sw = Number(data.hourly.shortwave_radiation[hr] ?? 0);
      // Adjust 10m wind to 2m height via standard logarithmic profile (~0.75 factor)
      const ws2m = Math.max(0.5, Number(data.hourly.wind_speed_10m[hr] ?? 1.5) * 0.75);
      const phys = computeWbgtLiljegren(ta, rh, sw, ws2m, opts.lat, doy, hr);
      hourly24.push({
        hour: hr,
        label: `${String(hr).padStart(2, "0")}:00`,
        ta: Number(ta.toFixed(1)),
        rh: Math.round(rh),
        sw: Math.round(sw),
        ws: Number(ws2m.toFixed(1)),
        wbgtOut: Number(phys.wbgtOut.toFixed(1)),
        wbgtShade: Number(phys.wbgtShade.toFixed(1)),
      });
    }

    return {
      source: "live-open-meteo",
      sourceLabel: "LIVE HARI INI · Open-Meteo × Liljegren",
      fetchedAtLabel: now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      dateLabel,
      hourly24,
      currentHour,
    };
  } catch {
    // 100% deterministic offline fallback to verified NASA POWER 2024 climatology
    const hourly24: HourlyThermalPoint[] = [];
    for (let hr = 0; hr < 24; hr += 1) {
      if (opts.fallback24h) {
        hourly24.push({
          hour: hr,
          label: `${String(hr).padStart(2, "0")}:00`,
          ta: opts.fallback24h.ta[hr] ?? 28.0,
          rh: Math.round(opts.fallback24h.rh[hr] ?? 78),
          sw: hr >= 6 && hr <= 17 ? Math.round(Math.sin(((hr - 6) / 11) * Math.PI) * 750) : 0,
          ws: 1.5,
          wbgtOut: opts.fallback24h.out[hr] ?? 26.0,
          wbgtShade: opts.fallback24h.shade[hr] ?? 24.5,
        });
      } else if (opts.fallbackHeatmap) {
        const clamped = Math.min(17, Math.max(6, hr)) - 6;
        const nightFactor = hr < 6 || hr > 17 ? 0.88 : 1.0;
        const wOut = Number((opts.fallbackHeatmap.out[clamped][monthIdx] * nightFactor).toFixed(1));
        const wSh = Number((opts.fallbackHeatmap.shade[clamped][monthIdx] * nightFactor).toFixed(1));
        const ta = Number((opts.fallbackHeatmap.ta[clamped][monthIdx] * nightFactor).toFixed(1));
        hourly24.push({
          hour: hr,
          label: `${String(hr).padStart(2, "0")}:00`,
          ta,
          rh: 76,
          sw: hr >= 6 && hr <= 17 ? Math.round(Math.sin(((hr - 6) / 11) * Math.PI) * 700) : 0,
          ws: 1.5,
          wbgtOut: wOut,
          wbgtShade: wSh,
        });
      }
    }

    return {
      source: "offline-nasa-2024",
      sourceLabel: "OFFLINE · Klimatologi NASA POWER 2024",
      fetchedAtLabel: "Mode Deterministik",
      dateLabel,
      hourly24,
      currentHour,
    };
  } finally {
    window.clearTimeout(timer);
  }
}
