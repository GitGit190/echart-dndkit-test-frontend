import type { EChartsOption } from 'echarts'
import BasicChart from '../BasicChart'
import { chartToken } from './chartSetup'
import type { ChartDatum } from '../../type/chart.type'

export default function DonutChart({ data, height, colors, legendPosition = 'right' }: { data: ChartDatum[]; height: string | number; colors?: string[]; legendPosition?: 'bottom' | 'right' }) {
  const bottom = legendPosition === 'bottom'
  const option: EChartsOption = {
    color: colors ?? ['chart-1', 'chart-3', 'chart-2'].map(chartToken),
    tooltip: { confine: true, trigger: 'item', formatter: '{b}: {d}%' },
    legend: {
      ...(bottom ? { bottom: 0, left: 'center' } : { right: 0, top: 'middle', orient: 'vertical' }),
      textStyle: { color: chartToken('chart-label') }, itemWidth: 10, itemHeight: 10,
    },
    series: [{
      type: 'pie', radius: ['43%', '71%'], center: bottom ? ['50%', '42%'] : ['35%', '50%'],
      label: { show: false }, itemStyle: { borderWidth: 2, borderColor: chartToken('surface') }, data,
    }],
  }
  return <BasicChart option={option} height={height} />
}
