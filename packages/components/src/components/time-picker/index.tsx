import { connect, mapModelValue, mapReadPretty } from '@formvk/vue'
import { TimePicker as AntTimePicker, TimeRangePicker as AntTimeRangePicker } from 'antdv-next'
import { computed, defineComponent } from 'vue'

import { dayjsable } from '../../shared'
import { TextTimePicker, TextTimeRangePicker } from '../preview-text'

type TimePickerWrapperProps = {
  /** 展示格式，默认 HH:mm:ss */
  format?: string
  hourStep?: number
  minuteStep?: number
  secondStep?: number
  allowClear?: boolean
  disabled?: boolean
  showNow?: boolean
}

const createTimePicker = (range: boolean, name: string) =>
  defineComponent<TimePickerWrapperProps>({
    name,
    inheritAttrs: false,
    props: {
      format: String,
    },
    setup(props, { attrs, slots }) {
      // 同 DatePicker：兼容字符串形式的初始值
      const pickerValue = computed(() => dayjsable(attrs.value as any))
      return () => {
        const { value: _value, 'onUpdate:value': onUpdateValue, valueFormat: _valueFormat, ...rest } = attrs
        const Component: any = range ? AntTimeRangePicker : AntTimePicker
        return (
          <Component
            {...rest}
            format={props.format ?? 'HH:mm:ss'}
            value={pickerValue.value}
            onUpdate:value={onUpdateValue as any}
          >
            {slots}
          </Component>
        )
      }
    },
  })

export const TimePicker = connect(
  createTimePicker(false, 'TimePicker'),
  mapModelValue('value'),
  mapReadPretty(TextTimePicker)
)

export const TimeRangePicker = connect(
  createTimePicker(true, 'TimeRangePicker'),
  mapModelValue('value'),
  mapReadPretty(TextTimeRangePicker)
)
