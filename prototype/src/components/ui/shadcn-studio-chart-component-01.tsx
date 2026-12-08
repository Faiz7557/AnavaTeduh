'use client'

import * as React from 'react'
import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar'
import { Bar, BarChart, Label, Pie, PieChart, ResponsiveContainer, Tooltip, YAxis } from 'recharts'
import type { DefaultTooltipContentProps, TooltipValueType } from 'recharts'

import { cn } from '@/lib/utils'
import { TropicalPalmWatermark, TropicalWaveSunWatermark } from '@/components/ui/tropical-brand'

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export type IconComponent = React.ComponentType<{ className?: string }>

export interface SalesMetric {
  icon: IconComponent
  title: string
  value: string
  /** Optional muted note under value for policy/data provenance context. */
  caption?: string
  /** Optional custom tint classes for the icon badge (defaults to primary/10). */
  badgeClassName?: string
  /** Optional custom text color class for the numeric value. */
  valueClassName?: string
}

export interface RevenueSlice {
  /** Unique id, also used as the chart colour key. */
  id: string
  label: string
  value: number
  /** Percentage (0-100) of the primary colour used for the slice. Defaults by position: 100, 60, 20. */
  strength?: number
  /** Optional explicit CSS colour override (falls back to primary color-mix). */
  color?: string
}

export interface SalesCompany {
  name: string
  email: string
  logoSrc?: string
  /** Optional custom emblem element rendered when no external logoSrc is supplied. */
  logoNode?: React.ReactNode
}

export interface CohortIndicator {
  icon: IconComponent
  label: string
  sublabel?: string
}

export interface SalesMetricsCardProps {
  title?: string
  /** Optional right-aligned header control (e.g. Nasional vs Provinsi switcher). */
  headerAction?: React.ReactNode
  company?: SalesCompany
  metrics?: SalesMetric[]
  revenueTitle?: string
  revenueSlices?: RevenueSlice[]
  /** Value shown in the centre of the donut chart. */
  revenueTotal?: string
  revenueTotalLabel?: string
  /** Optional unit suffix shown in donut tooltip values (e.g. " T"). */
  revenueValueSuffix?: string
  planCompletedLabel?: string
  /** Plan completion in percent (0-100). */
  planCompleted?: number
  /** Optional formatted string override for the bottom donut figure (e.g. "81,7%"). */
  planCompletedDisplay?: string
  salesPlanTitle?: string
  /** Sales plan progress in percent (0-100), drives the 24-segment bar chart. */
  salesPlanPercentage?: number
  /** Optional formatted string override for the hero figure (e.g. "-82,4%"). */
  salesPlanDisplay?: string
  salesPlanCaption?: string
  cohortTitle?: string
  cohortDescription?: React.ReactNode
  cohortIndicators?: CohortIndicator[]
  /** Optional accent colour for the 24-segment bar chart (defaults to var(--color-primary)). */
  barColor?: string
  className?: string
}

export type ChartConfig = Record<string, { label?: React.ReactNode; color?: string }>

/* -------------------------------------------------------------------------- */
/*                                 UI primitives                              */
/* -------------------------------------------------------------------------- */

function Card({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='card'
      className={cn(
        'group/card bg-card text-card-foreground ring-[#063B4D]/10 flex flex-col gap-(--card-spacing) overflow-hidden rounded-2xl py-(--card-spacing) text-sm ring-1 shadow-[0_4px_20px_-6px_rgba(6,59,77,0.06)] [--card-spacing:--spacing(4)]',
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot='card-header'
      className={cn('group/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing)', className)}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<'h3'>) {
  return <h3 data-slot='card-title' className={cn('text-base leading-snug font-medium', className)} {...props} />
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot='card-content' className={cn('px-(--card-spacing)', className)} {...props} />
}

function Avatar({ className, ...props }: AvatarPrimitive.Root.Props) {
  return (
    <AvatarPrimitive.Root
      data-slot='avatar'
      className={cn(
        'group/avatar after:border-border relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:mix-blend-darken dark:after:mix-blend-lighten',
        className
      )}
      {...props}
    />
  )
}

function AvatarFallback({ className, ...props }: AvatarPrimitive.Fallback.Props) {
  return (
    <AvatarPrimitive.Fallback
      data-slot='avatar-fallback'
      className={cn('bg-muted text-muted-foreground flex size-full items-center justify-center rounded-full text-sm', className)}
      {...props}
    />
  )
}

/* -------------------------------------------------------------------------- */
/*                                Chart helpers                               */
/* -------------------------------------------------------------------------- */

const ChartContext = React.createContext<{ config: ChartConfig } | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) throw new Error('useChart must be used within a <ChartContainer />')
  return context
}

function ChartStyle({ id, config }: { id: string; config: ChartConfig }) {
  const colorConfig = Object.entries(config).filter(([, item]) => item.color)
  if (!colorConfig.length) return null

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `[data-chart=${id}] {\n${colorConfig
          .map(([key, item]) => `  --color-${key}: ${item.color};`)
          .join('\n')}\n}`
      }}
    />
  )
}

export function ChartContainer({
  className,
  children,
  config,
  ...props
}: React.ComponentProps<'div'> & {
  config: ChartConfig
  children: React.ComponentProps<typeof ResponsiveContainer>['children']
}) {
  const uniqueId = React.useId()
  const chartId = `chart-${uniqueId.replace(/:/g, '')}`

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot='chart'
        data-chart={chartId}
        className={cn(
          'flex aspect-video justify-center text-xs [&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden [&_.recharts-surface]:outline-hidden',
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <ResponsiveContainer initialDimension={{ width: 320, height: 200 }}>{children}</ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

export function ChartTooltipContent({
  active,
  payload,
  className,
  hideLabel = false,
  label,
  nameKey,
  valueSuffix = ''
}: React.ComponentProps<typeof Tooltip> &
  React.ComponentProps<'div'> & {
    hideLabel?: boolean
    nameKey?: string
    valueSuffix?: string
  } & Omit<DefaultTooltipContentProps<TooltipValueType, number | string>, 'accessibilityLayer'>) {
  const { config } = useChart()

  if (!active || !payload?.length) return null

  return (
    <div
      className={cn(
        'border-border/50 bg-background grid min-w-36 items-start gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs shadow-xl',
        className
      )}
    >
      {!hideLabel && typeof label === 'string' && label && (
        <div className='font-medium'>{config[label]?.label ?? label}</div>
      )}
      <div className='grid gap-1.5'>
        {payload
          .filter(item => item.type !== 'none')
          .map((item, index) => {
            const key = String(nameKey ?? item.name ?? item.dataKey ?? 'value')
            const itemConfig = config[key]
            const indicatorColor = item.payload?.fill ?? item.color

            return (
              <div key={index} className='flex w-full flex-wrap items-center gap-2'>
                <div
                  className='h-2.5 w-2.5 shrink-0 rounded-[2px]'
                  style={{ backgroundColor: indicatorColor, borderColor: indicatorColor }}
                />
                <div className='flex flex-1 items-center justify-between gap-3 leading-none'>
                  <span className='text-muted-foreground'>{itemConfig?.label ?? item.name}</span>
                  {item.value != null && (
                    <span className='text-foreground font-mono font-medium tabular-nums'>
                      {typeof item.value === 'number' ? item.value.toLocaleString('id-ID') : String(item.value)}
                      {valueSuffix}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*                     Reusable 24-Segment Pill Bar Chart                     */
/* -------------------------------------------------------------------------- */

const TOTAL_BARS = 24

export function SegmentedProgressBar({
  percentage,
  totalBars = TOTAL_BARS,
  color = 'var(--color-primary)',
  ariaLabel,
  className
}: {
  percentage: number
  totalBars?: number
  color?: string
  ariaLabel: string
  className?: string
}) {
  const clamped = Math.max(0, Math.min(100, percentage))
  const filledBars = Math.round((clamped * totalBars) / 100)

  const chartData = React.useMemo(
    () => Array.from({ length: totalBars }, (_, index) => ({ index, value: index < filledBars ? 315 : 0.0001 })),
    [filledBars, totalBars]
  )

  const chartConfig = React.useMemo<ChartConfig>(() => ({ value: { label: ariaLabel } }), [ariaLabel])

  return (
    <ChartContainer
      config={chartConfig}
      className={cn('h-7.75 w-full aspect-auto', className)}
      role='img'
      aria-label={ariaLabel}
    >
      <BarChart data={chartData} margin={{ left: 0, right: 0, top: 0, bottom: 0 }} maxBarSize={16}>
        <YAxis hide domain={[0, 315]} />
        <Bar
          dataKey='value'
          fill={color}
          isAnimationActive={false}
          background={{ fill: `color-mix(in oklab, ${color} 12%, transparent)`, radius: 12 }}
          radius={12}
        />
      </BarChart>
    </ChartContainer>
  )
}

/* -------------------------------------------------------------------------- */
/*                                    Block                                   */
/* -------------------------------------------------------------------------- */

const DEFAULT_STRENGTHS = [100, 60, 20, 10]

const SalesMetricsCard = ({
  title = 'Sales metrics',
  headerAction,
  company,
  metrics = [],
  revenueTitle = 'Revenue goal',
  revenueSlices = [],
  revenueTotal = '',
  revenueTotalLabel = 'Total Profit',
  revenueValueSuffix = '',
  planCompletedLabel = 'Plan completed',
  planCompleted = 0,
  planCompletedDisplay,
  salesPlanTitle = 'Sales plan',
  salesPlanPercentage = 0,
  salesPlanDisplay,
  salesPlanCaption = 'Percentage profit from total sales',
  cohortTitle = 'Cohort analysis indicators',
  cohortDescription = '',
  cohortIndicators = [],
  barColor = 'var(--color-primary)',
  className
}: SalesMetricsCardProps) => {
  const revenueChartConfig = React.useMemo<ChartConfig>(() => {
    const config: ChartConfig = { sales: { label: revenueTitle } }
    revenueSlices.forEach((slice, index) => {
      const strength = slice.strength ?? DEFAULT_STRENGTHS[index] ?? 10
      config[slice.id] = {
        label: slice.label,
        color:
          slice.color ??
          (strength >= 100
            ? 'var(--color-primary)'
            : `color-mix(in oklab, var(--color-primary) ${strength}%, transparent)`)
      }
    })
    return config
  }, [revenueSlices, revenueTitle])

  const revenueChartData = React.useMemo(
    () =>
      revenueSlices.map(slice => ({
        month: slice.id,
        sales: slice.value,
        fill: `var(--color-${slice.id})`
      })),
    [revenueSlices]
  )

  return (
    <Card className={cn('[--card-spacing:--spacing(5)]', className)}>
      <CardContent>
        <div className='grid gap-6 lg:grid-cols-5'>
          <div className='flex flex-col justify-between gap-6 lg:col-span-3'>
            <div className='flex flex-wrap items-center justify-between gap-3'>
              <h2 className='text-lg font-semibold tracking-tight'>{title}</h2>
              {headerAction}
            </div>

            {company && (
              <div className='flex items-center gap-3.5'>
                {company.logoNode ? (
                  company.logoNode
                ) : company.logoSrc ? (
                  <img src={company.logoSrc} className='size-10.5 rounded-lg object-cover' alt={`${company.name} logo`} />
                ) : null}
                <div className='flex flex-col gap-0.5'>
                  <span className='font-display text-2xl leading-tight font-semibold tracking-tight text-[#063B4D]'>{company.name}</span>
                  <span className='text-muted-foreground text-xs'>{company.email}</span>
                </div>
              </div>
            )}

            <ul className='grid gap-3.5 sm:grid-cols-2'>
              {metrics.map(metric => (
                <li key={metric.title}>
                  <Card className='ring-[#063B4D]/10 rounded-xl py-3 shadow-none ring-1 transition-all hover:bg-[#F7FAF9] hover:ring-[#0A8F9D]/25 [--card-spacing:--spacing(3.5)]'>
                    <CardContent className='flex items-center gap-3 px-4'>
                      <Avatar className='size-10.5 rounded-xl after:border-0'>
                        <AvatarFallback
                          className={cn(
                            'bg-[#ECF8F7] ring-1 ring-[#0A8F9D]/16 text-[#0A8F9D] shrink-0 rounded-xl',
                            metric.badgeClassName
                          )}
                        >
                          <metric.icon className='size-6.5' />
                        </AvatarFallback>
                      </Avatar>
                      <div className='min-w-0 flex flex-col gap-0.5'>
                        <span className='text-muted-foreground truncate text-xs font-medium'>{metric.title}</span>
                        <span className={cn('font-mono text-lg leading-tight font-semibold tabular-nums', metric.valueClassName)}>
                          {metric.value}
                        </span>
                        {metric.caption ? (
                          <span className='text-muted-foreground truncate text-[11px]'>{metric.caption}</span>
                        ) : null}
                      </div>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ul>
          </div>

          <Card className='relative justify-between gap-4 bg-gradient-to-br from-[#A6E3E0]/26 via-[#F5FBFA] to-white shadow-none ring-1 ring-[#0A8F9D]/20 lg:col-span-2 [--card-spacing:--spacing(4)]'>
            <TropicalWaveSunWatermark className='absolute -right-6 -top-4 size-36 text-[#0A8F9D]/12' />
            <CardHeader className='relative gap-1'>
              <CardTitle className='font-display text-base font-semibold tracking-tight text-[#063B4D]'>{revenueTitle}</CardTitle>
            </CardHeader>

            <CardContent className='relative space-y-4'>
              <div className='rounded-2xl bg-white/92 p-3 ring-1 ring-[#063B4D]/8 space-y-3'>
                <ChartContainer
                  config={revenueChartConfig}
                  className='h-40 w-full aspect-auto'
                  role='img'
                  aria-label={`${revenueTitle}: ${revenueSlices.map(slice => `${slice.label} ${slice.value}`).join(', ')}`}
                >
                  <PieChart margin={{ top: 0, bottom: 0, left: 0, right: 0 }}>
                    <Tooltip
                      cursor={false}
                      content={<ChartTooltipContent hideLabel valueSuffix={revenueValueSuffix} />}
                    />
                    <Pie
                      data={revenueChartData}
                      dataKey='sales'
                      nameKey='month'
                      startAngle={300}
                      endAngle={660}
                      innerRadius={56}
                      outerRadius={74}
                      paddingAngle={2}
                      stroke='none'
                      isAnimationActive={false}
                    >
                      <Label
                        content={({ viewBox }) => {
                          if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                            return (
                              <text x={viewBox.cx} y={viewBox.cy} textAnchor='middle' dominantBaseline='middle'>
                                <tspan
                                  x={viewBox.cx}
                                  y={(viewBox.cy || 0) - 9}
                                  className='fill-card-foreground font-mono text-base font-semibold tabular-nums'
                                >
                                  {revenueTotal}
                                </tspan>
                                <tspan x={viewBox.cx} y={(viewBox.cy || 0) + 14} className='fill-muted-foreground text-[11px]'>
                                  {revenueTotalLabel}
                                </tspan>
                              </text>
                            )
                          }
                        }}
                      />
                    </Pie>
                  </PieChart>
                </ChartContainer>

                <div className='flex flex-wrap gap-x-3 gap-y-1 border-t border-[#063B4D]/8 pt-2.5 text-[11px] text-muted-foreground'>
                  {revenueSlices.map(slice => {
                    const color = revenueChartConfig[slice.id]?.color
                    return (
                      <span key={slice.id} className='inline-flex items-center gap-1.5'>
                        <span className='size-2 rounded-full shrink-0' style={{ backgroundColor: color }} />
                        <span className='truncate'>{slice.label}</span>
                      </span>
                    )
                  })}
                </div>
              </div>

              <div className='flex items-baseline justify-between gap-2 px-1'>
                <span className='text-sm font-semibold text-[#254B57]'>{planCompletedLabel}</span>
                <span className='font-mono text-2xl font-semibold tabular-nums text-[#063B4D]'>
                  {planCompletedDisplay ?? `${planCompleted}%`}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </CardContent>

      <CardContent>
        <Card className='relative bg-gradient-to-br from-[#A6E3E0]/32 via-[#F2FAF9] to-white shadow-none ring-1 ring-[#0A8F9D]/20 [--card-spacing:--spacing(4.5)]'>
          <TropicalPalmWatermark className='absolute -right-8 -top-8 size-48 text-[#0A8F9D]/12' />
          <CardContent className='relative grid gap-5 lg:grid-cols-5 items-center'>
            <div className='flex flex-col justify-center gap-2 rounded-2xl bg-white/92 p-4 ring-1 ring-[#063B4D]/8'>
              <h3 className='text-xs font-semibold uppercase tracking-wider text-[#466873]'>{salesPlanTitle}</h3>
              <span className='font-mono text-4xl xl:text-5xl leading-none font-semibold tracking-tight tabular-nums text-[#0A8F9D]'>
                {salesPlanDisplay ?? `${salesPlanPercentage}%`}
              </span>
              <span className='text-[#466873] text-xs leading-relaxed'>{salesPlanCaption}</span>
            </div>
            <div className='flex flex-col gap-3.5 lg:col-span-4'>
              <div className='space-y-1.5'>
                <h3 className='font-display text-base font-semibold tracking-tight text-[#063B4D]'>{cohortTitle}</h3>
                <div className='text-[#254B57] text-xs leading-relaxed text-wrap'>{cohortDescription}</div>
              </div>
              <ul className='grid gap-2.5 sm:grid-cols-2'>
                {cohortIndicators.map(indicator => (
                  <li
                    key={indicator.label}
                    className='flex items-center gap-2.5 rounded-xl bg-white/94 px-3 py-2.5 ring-1 ring-[#063B4D]/8'
                  >
                    <Avatar className='size-9.5 rounded-xl after:border-0'>
                      <AvatarFallback className='bg-[#ECF8F7] ring-1 ring-[#0A8F9D]/16 text-[#0A8F9D] rounded-xl'>
                        <indicator.icon className='size-6' />
                      </AvatarFallback>
                    </Avatar>
                    <div className='min-w-0'>
                      <span className='block text-xs sm:text-sm font-semibold leading-snug text-[#063B4D]'>{indicator.label}</span>
                      {indicator.sublabel ? (
                        <span className='block text-[11px] text-[#466873]'>{indicator.sublabel}</span>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>

              <div className='rounded-xl bg-white/92 px-3 py-2 ring-1 ring-[#063B4D]/8'>
                <SegmentedProgressBar
                  percentage={salesPlanPercentage}
                  color={barColor}
                  ariaLabel={`${salesPlanTitle}: ${salesPlanDisplay ?? `${salesPlanPercentage}%`}`}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  )
}

export default SalesMetricsCard
