import { connect, mapModelValue, mapProps, mapReadPretty } from '@formvk/vue'
import { Segmented as AntSegmented } from 'antdv-next'

import { TextSelect } from '../preview-text'

export const Segmented: typeof AntSegmented = connect(
  AntSegmented,
  mapModelValue('value'),
  mapProps({
    dataSource: 'options',
  }),
  mapReadPretty(TextSelect)
) as unknown as typeof AntSegmented
