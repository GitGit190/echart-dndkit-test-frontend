import { graphic } from 'echarts/core'
import type { EChartsOption } from 'echarts'
import BasicChart from '../BasicChart'
import { chartToken } from './chartSetup'
import type { AxisSeries } from '../../type/chart.type'

type Props = {
  data: (number | null)[] | AxisSeries[]
  xaxis: string[]
  title?: string
  color?: string[]
  seriesColors?: string[]
  width?: string | number
  height: string | number
  smooth?: boolean
  dot?: boolean
  stacked?: boolean
  compact?: boolean
}

export default function LineChart({ title, data, xaxis, color, seriesColors, width, height, smooth = true, dot = false, stacked = false, compact = false }: Props) {
  const items: AxisSeries[] = data[0] && typeof data[0] === 'object' ? data as AxisSeries[] : [{ name: title || 'Sales', data: data as (number | null)[] }]
  const length = Math.max(xaxis.length, ...items.map(item => item.data.length))
  const categories = Array.from({ length }, (_, index) => xaxis[index] ?? `Item ${index + 1}`)
  const axisText = chartToken('chart-label')
  const gridColor = chartToken('chart-grid')
  const fill = color?.length === 1 ? color[0] : color?.length ? new graphic.LinearGradient(0, 0, 0, 1, color.map((stop, index) => ({
    offset: index / (color.length - 1), color: stop,
  }))) : undefined
  const option: EChartsOption = {
    ...(title ? { title: { text: title, left: 'center' } } : {}),
    color: seriesColors ?? [chartToken('chart-1'), chartToken('chart-2')],
    tooltip: { trigger: 'axis', confine: true },
    grid: { left: compact ? 0 : 8, right: 8, bottom: compact ? 4 : 10, top: compact ? 8 : 18, containLabel: true },
    xAxis: { type: 'category', data: categories, boundaryGap: false, axisTick: { show: false }, axisLine: { lineStyle: { color: gridColor } }, axisLabel: { color: axisText, hideOverlap: true, show: !compact } },
    yAxis: { type: 'value', axisLabel: { color: axisText, show: !compact }, splitLine: { show: !compact, lineStyle: { color: gridColor } } },
    series: items.map(item => ({
      name: item.name, type: 'line', smooth, showSymbol: dot, lineStyle: { width: 2.5 },
      data: Array.from({ length }, (_, index) => item.data[index] ?? null),
      ...(stacked ? { stack: 'total' } : {}),
      ...(fill ? { areaStyle: { color: fill } } : {}),
    })),
  }
  return <BasicChart option={option} height={height} width={width} />
}
