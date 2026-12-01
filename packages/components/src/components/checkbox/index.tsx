import { connect, mapModelValue, mapProps, mapReadPretty } from '@formvk/vue'
import { Checkbox as AntCheckbox, CheckboxGroup as AntCheckboxGroup } from 'antdv-next'

import { TextSelect } from '../preview-text'

export const Checkbox: typeof AntCheckbox = connect(
  AntCheckbox,
  mapModelValue('checked')
) as unknown as typeof AntCheckbox

export const CheckboxGroup: typeof AntCheckboxGroup = connect(
  AntCheckboxGroup,
  mapModelValue('value'),
  mapProps({
    dataSource: 'options',
  }),
  mapReadPretty(TextSelect, {
    multiple: true,
  })
) as unknown as typeof AntCheckboxGroup
