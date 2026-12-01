import { connect, mapModelValue, mapProps, mapReadPretty } from '@formvk/vue'
import { Cascader as AntCascader } from 'antdv-next'

import { TextCascader } from '../preview-text'

export const Cascader: typeof AntCascader = connect(
  AntCascader,
  mapModelValue('value'),
  mapProps({
    dataSource: 'options',
  }),
  mapReadPretty(TextCascader)
) as unknown as typeof AntCascader
