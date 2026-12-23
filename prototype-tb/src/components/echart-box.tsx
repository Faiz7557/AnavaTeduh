import { useEffect, useRef, useState } from "react";
import type { EChartsCoreOption } from "echarts/core";
import { Table } from "lucide-react";
import { echarts, ensureTemuTheme, warnaGrafik } from "@/lib/echarts-tema";
import { useGelap } from "@/lib/tema";
import { cn } from "@/lib/utils";

export interface EChartBoxProps {
  option: EChartsCoreOption;
  ariaLabel: string;
  height?: number | string;
  className?: string;
  tableHeaders?: string[];
  tableRows?: (string | number)[][];
  onChartClick?: (params: unknown) => void;
  /** Sembunyikan tombol tabel; tabel tetap ada untuk pembaca layar. */
  tanpaTombolTabel?: boolean;
}

/**
 * Pembungkus Apache ECharts modular bertema terang/gelap
 * dengan dukungan aria-label dan tabel alternatif aksesibilitas.
 */
export function EChartBox({
  option,
  ariaLabel,
  height = 320,
  className,
  tableHeaders,
  tableRows,
  onChartClick,
  tanpaTombolTabel = false,
}: EChartBoxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const instanceRef = useRef<ReturnType<typeof echarts.init> | null>(null);
  const [showTable, setShowTable] = useState(false);
  const gelap = useGelap();

  useEffect(() => {
    ensureTemuTheme();
    const el = containerRef.current;
    if (!el) return;
    if (el.clientWidth === 0 && typeof window !== "undefined" && navigator.userAgent.includes("jsdom")) {
      return;
    }

    const chart = echarts.init(el, gelap ? "gelap" : "terang", { renderer: "canvas" });
    instanceRef.current = chart;

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            chart.resize();
          })
        : null;
    ro?.observe(el);

    return () => {
      ro?.disconnect();
      chart.dispose();
      instanceRef.current = null;
    };
  }, [gelap]);

  useEffect(() => {
    const chart = instanceRef.current;
    if (!chart) return;
    chart.setOption(warnaGrafik(option, gelap), { notMerge: true });
  }, [option, gelap]);

  useEffect(() => {
    const chart = instanceRef.current;
    if (!chart || !onChartClick) return;
    const handler = (params: unknown) => onChartClick(params);
    chart.on("click", handler);
    return () => {
      chart.off("click", handler);
    };
  }, [onChartClick, gelap]);

  return (
    <div className={cn("w-full min-w-0 overflow-x-hidden", className)}>
      <div
        ref={containerRef}
        role="img"
        aria-label={ariaLabel}
        style={{ height }}
        className="w-full"
      />
      {tableHeaders && tableRows && tableRows.length > 0 ? (
        <div className={tanpaTombolTabel ? undefined : "mt-2"}>
          {tanpaTombolTabel ? null : (
          <button
            type="button"
            onClick={() => setShowTable((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg px-1.5 py-0.5 text-[11px] font-medium text-ink-soft transition-colors hover:bg-fill/70 hover:text-ink cursor-pointer"
          >
            <Table className="size-3.5" aria-hidden="true" />
            <span>{showTable ? "Sembunyikan tabel data" : "Lihat tabel data (aksesibilitas)"}</span>
          </button>
          )}
          {showTable ? (
            <div className="mt-2 max-h-60 overflow-auto overscroll-contain rounded-xl border border-line bg-card">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="sticky top-0 bg-fill text-ink">
                  <tr>
                    {tableHeaders.map((h) => (
                      <th key={h} className="px-2.5 py-1.5 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {tableRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-wine-soft">
                      {row.map((cell, ci) => (
                        <td key={ci} className="px-2.5 py-1.5 font-mono tabular-nums text-ink">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="sr-only">
              <table>
                <caption>{ariaLabel}</caption>
                <thead>
                  <tr>
                    {tableHeaders.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableRows.slice(0, 10).map((row, idx) => (
                    <tr key={idx}>
                      {row.map((cell, ci) => (
                        <td key={ci}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
