import { connect, mapModelValue, mapProps, mapReadPretty } from '@formvk/vue'
import { Radio as AntRadio, RadioGroup as AntRadioGroup } from 'antdv-next'

import { TextSelect } from '../preview-text'

export const InternalRadio: typeof AntRadio = connect(AntRadio, mapModelValue('checked')) as unknown as typeof AntRadio

export const RadioGroup: typeof AntRadioGroup = connect(
  AntRadioGroup,
  mapModelValue('value'),
  mapProps({
    dataSource: 'options',
  }),
  mapReadPretty(TextSelect)
) as unknown as typeof AntRadioGroup

export const Radio: typeof AntRadio = InternalRadio
