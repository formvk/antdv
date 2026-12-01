import { connect, mapModelValue, mapReadPretty } from '@formvk/vue'
import { InputNumber as AntInputNumber } from 'antdv-next'

import { TextInputNumber } from '../preview-text'

export type InputNumberRef = InstanceType<typeof AntInputNumber>

export const InputNumber = connect(AntInputNumber, mapModelValue('value'), mapReadPretty(TextInputNumber))
