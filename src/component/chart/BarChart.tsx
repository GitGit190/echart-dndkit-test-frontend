import type { EChartsOption } from 'echarts'
import BasicChart from '../BasicChart'
import { chartToken } from './chartSetup'
import type { AxisSeries } from '../../type/chart.type'

type Props = {
  categories: string[]
  series: AxisSeries[]
  height: number | string
  orientation?: 'horizontal' | 'vertical'
  showAxes?: boolean
  showValueAxis?: boolean
  showBarBackground?: boolean
  barMaxWidth?: number
  selected?: string
  onSelect?: (category: string) => void
}

export default function BarChart({
  categories, series, height, orientation = 'vertical', showAxes = true,
  showValueAxis = showAxes && orientation === 'vertical', showBarBackground = orientation === 'horizontal',
  barMaxWidth = 14, selected, onSelect,
}: Props) {
  const horizontal = orientation === 'horizontal'
  const axisColor = chartToken('chart-label')
  const categoryAxis = { type: 'category' as const, data: categories, inverse: horizontal, axisLine: { show: false }, axisTick: { show: false }, axisLabel: { show: showAxes, color: axisColor, hideOverlap: true } }
  const valueAxis = { type: 'value' as const, show: showValueAxis, axisLabel: { color: axisColor }, splitLine: { lineStyle: { color: chartToken('chart-grid') } } }
  const option: EChartsOption = {
    color: [chartToken('chart-1'), chartToken('chart-2'), chartToken('chart-3')],
    tooltip: { trigger: 'axis', confine: true },
    grid: { left: horizontal ? 112 : 3, right: horizontal ? 12 : 4, top: 5, bottom: 0, containLabel: !horizontal },
    xAxis: horizontal ? valueAxis : categoryAxis,
    yAxis: horizontal ? categoryAxis : valueAxis,
    series: series.map(item => ({
      type: 'bar',
      name: item.name,
      data: item.data.map((value, index) => selected && categories[index] === selected ? { value, itemStyle: { color: chartToken('primary-hover') } } : value),
      barMaxWidth,
      showBackground: showBarBackground,
      backgroundStyle: { color: chartToken('chart-grid'), borderRadius: 4 },
      itemStyle: { borderRadius: horizontal ? 4 : 7 },
    })),
  }
  return <BasicChart option={option} height={height} onEvents={onSelect ? { click: ({ name }) => onSelect(name) } : undefined} />
}
