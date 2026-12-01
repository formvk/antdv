import { connect, mapModelValue, mapProps, mapReadPretty } from '@formvk/vue'
import { TreeSelect as AntTreeSelect } from 'antdv-next'

import { TextTreeSelect } from '../preview-text'

export const TreeSelect: typeof AntTreeSelect = connect(
  AntTreeSelect,
  mapModelValue('value'),
  mapProps({
    dataSource: 'treeData',
  }),
  mapReadPretty(TextTreeSelect)
) as unknown as typeof AntTreeSelect
