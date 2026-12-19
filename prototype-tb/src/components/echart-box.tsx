import { useEffect, useRef, useState } from "react";
import type { EChartsCoreOption } from "echarts/core";
import { Table } from "lucide-react";
import { echarts, ensureTemuTheme } from "@/lib/echarts-tema";
import { cn } from "@/lib/utils";

export interface EChartBoxProps {
  option: EChartsCoreOption;
  ariaLabel: string;
  height?: number;
  className?: string;
  tableHeaders?: string[];
  tableRows?: (string | number)[][];
  onChartClick?: (params: unknown) => void;
}

/**
 * Pembungkus Apache ECharts modular bertema `temu` (Warm Clinical Harmony)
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
}: EChartBoxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const instanceRef = useRef<ReturnType<typeof echarts.init> | null>(null);
  const [showTable, setShowTable] = useState(false);

  useEffect(() => {
    ensureTemuTheme();
    const el = containerRef.current;
    if (!el) return;
    if (el.clientWidth === 0 && typeof window !== "undefined" && navigator.userAgent.includes("jsdom")) {
      return;
    }

    const chart = echarts.init(el, "temu", { renderer: "canvas" });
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
  }, []);

  useEffect(() => {
    const chart = instanceRef.current;
    if (!chart) return;
    chart.setOption(option, { notMerge: true });
  }, [option]);

  useEffect(() => {
    const chart = instanceRef.current;
    if (!chart || !onChartClick) return;
    const handler = (params: unknown) => onChartClick(params);
    chart.on("click", handler);
    return () => {
      chart.off("click", handler);
    };
  }, [onChartClick]);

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
        <div className="mt-2">
          <button
            type="button"
            onClick={() => setShowTable((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg px-1.5 py-0.5 text-[11px] font-medium text-[#6B484E] transition-colors hover:bg-[#EFE2DD]/70 hover:text-[#3B1B22] cursor-pointer"
          >
            <Table className="size-3.5" aria-hidden="true" />
            <span>{showTable ? "Sembunyikan tabel data" : "Lihat tabel data (aksesibilitas)"}</span>
          </button>
          {showTable ? (
            <div className="mt-2 max-h-60 overflow-auto overscroll-contain rounded-xl border border-[#E3D0CA] bg-[#FFFDFC]">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="sticky top-0 bg-[#EFE2DD] text-[#3B1B22]">
                  <tr>
                    {tableHeaders.map((h) => (
                      <th key={h} className="px-2.5 py-1.5 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE2DD]">
                  {tableRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#FEF3F3]">
                      {row.map((cell, ci) => (
                        <td key={ci} className="px-2.5 py-1.5 font-mono tabular-nums text-[#3B1B22]">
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
