import { connect, mapModelValue, mapProps, mapReadPretty } from '@formvk/vue'
import { Select as AntSelect } from 'antdv-next'

import { TextSelect } from '../preview-text'

export const Select: typeof AntSelect = connect(
  AntSelect,
  mapModelValue('value'),
  mapProps({
    dataSource: 'options',
    loading: true,
  }),
  mapReadPretty(TextSelect)
) as unknown as typeof AntSelect
