import type { EChartsOption } from 'echarts'
import BasicChart from '../BasicChart'
import { chartToken, echarts } from './chartSetup'
import world from '../../assets/world.geo.json'
import type { ChartDatum } from '../../type/chart.type'

// Natural Earth 1:110m country boundaries, public domain.
// https://www.naturalearthdata.com/about/terms-of-use/
echarts.registerMap('world', world as Parameters<typeof echarts.registerMap>[1])

export default function MapChart({ data, selected, onSelect, height }: {
  data: ChartDatum[]; selected: string; onSelect: (name: string) => void; height: string | number
}) {
  const option: EChartsOption = {
    tooltip: { trigger: 'item', confine: true, formatter: '{b}: {c}' },
    visualMap: { min: 0, max: Math.max(...data.map(item => item.value), 1), show: false, inRange: { color: [chartToken('selected'), chartToken('chart-1')] } },
    series: [{
      type: 'map', map: 'world', left: 'center', top: 'center', layoutCenter: ['50%', '51%'], layoutSize: '95%', roam: true, scaleLimit: { min: 1, max: 4 },
      itemStyle: { areaColor: chartToken('border'), borderColor: chartToken('surface'), borderWidth: 0.5 },
      emphasis: { label: { show: false }, itemStyle: { areaColor: chartToken('chart-4') } },
      data: data.map(item => item.name === selected ? { ...item, itemStyle: { areaColor: chartToken('primary-hover') } } : item),
    }],
  }
  return <BasicChart option={option} height={height} onEvents={{ click: ({ name }) => onSelect(name) }} />
}
