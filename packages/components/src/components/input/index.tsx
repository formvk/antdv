import { LoadingOutlined } from '@antdv-next/icons'
import { connect, mapModelValue, mapReadPretty, useField } from '@formvk/vue'
import { Input as AntInput, TextArea as AntTextArea } from 'antdv-next'
import type { InputProps } from 'antdv-next'
import { defineComponent } from 'vue'

import { TextInput } from '../preview-text'

const InputWrapper = defineComponent<InputProps>({
  name: 'Input',
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    const field = useField()
    return () => (
      <AntInput {...attrs}>
        {{
          ...slots,
          suffix: () => {
            const currentField = field.value as any
            if (currentField?.loading || currentField?.validating) {
              return <LoadingOutlined spin />
            }
            return slots.suffix?.()
          },
        }}
      </AntInput>
    )
  },
})

export const Input = connect(InputWrapper, mapModelValue('value'), mapReadPretty(TextInput))

export const TextArea = connect(AntTextArea, mapModelValue('value'), mapReadPretty(TextInput))
