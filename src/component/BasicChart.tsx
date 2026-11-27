import ReactECharts from 'echarts-for-react/lib/core'
import type { EChartsOption } from 'echarts'
import { echarts } from './chart/chartSetup'

export default function BasicChart({ option, height, width = '100%', onEvents }: {
  option: EChartsOption
  height: number | string
  width?: number | string
  onEvents?: { click?: (event: { name: string }) => void }
}) {
  return <ReactECharts echarts={echarts} option={{ aria: { enabled: true }, ...option }} onEvents={onEvents}
    style={{ minWidth: 0, width, height }} replaceMerge={['series']} />
}
