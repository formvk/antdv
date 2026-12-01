<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical" @auto-submit="handleSubmit">
        <SchemaField :schema="schema" />
      </Form>
      <pre v-if="result" :style="preStyle">{{ result }}</pre>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { connect, createForm, createSchema, createSchemaOptions, mapProps, SchemaField } from '@formvk/vue'
import { DatePicker } from 'antdv-next'
import dayjs from 'dayjs'
import { defineComponent, h, ref } from 'vue'
import type { PropType } from 'vue'

// 表单里存时间戳，控件需要 Dayjs：相当于 antd 的 getValueProps + normalize
const BaseTimestampDatePicker = defineComponent({
  name: 'BaseTimestampDatePicker',
  inheritAttrs: false,
  props: {
    modelValue: { type: Number as PropType<number | undefined>, default: undefined },
  },
  emits: ['update:modelValue'],
  setup(props, { attrs, emit }) {
    return () =>
      h(DatePicker, {
        ...attrs,
        value: props.modelValue ? dayjs(Number(props.modelValue)) : undefined,
        'onUpdate:value': (value: any) => emit('update:modelValue', value ? value.valueOf() : undefined),
      })
  },
})

const TimestampDatePicker = connect(
  BaseTimestampDatePicker,
  mapProps((props: Record<string, any>) => props)
)

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: { ...fieldComponents, TimestampDatePicker },
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  date: f.TimestampDatePicker({ title: '日期（时间戳）', required: true }),
})

const form = createForm({
  values: { date: dayjs('2024-01-01').valueOf() },
})
const result = ref('')

const handleSubmit = (values: any) => {
  result.value = JSON.stringify(values)
}

const stackStyle = { display: 'grid', gap: '12px' }
const preStyle = {
  margin: 0,
  padding: '12px',
  borderRadius: '6px',
  background: 'var(--vp-c-bg-soft, #f5f5f5)',
  fontSize: '12px',
}
</script>
