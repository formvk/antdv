<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <div :style="controlStyle">
        表单变体
        <Segmented v-model:value="variant" :options="variantOptions" />
      </div>
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
      </Form>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { Segmented } from 'antdv-next'
import { ref, watch } from 'vue'

type Variant = 'outlined' | 'filled' | 'borderless' | 'underlined'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  input: f.Input({ title: 'Input', required: true }),
  number: f.InputNumber({
    title: 'InputNumber',
    required: true,
    componentProps: { style: { width: '100%' } },
  }),
  select: f.Select({
    title: 'Select',
    required: true,
    enum: [
      { label: '演示选项', value: 'demo' },
      { label: '其他选项', value: 'other' },
    ],
  }),
  date: f.DatePicker({ title: 'DatePicker', required: true }),
  password: f.Password({ title: 'Password' }),
})

const form = createForm()
const variant = ref<Variant>('outlined')
const variantOptions: { label: string; value: Variant }[] = [
  { label: 'outlined', value: 'outlined' },
  { label: 'filled', value: 'filled' },
  { label: 'borderless', value: 'borderless' },
  { label: 'underlined', value: 'underlined' },
]

watch(variant, value => {
  // 通过字段状态批量下发 antd 控件的 variant
  form.setFieldState('*', state => {
    state.componentProps = { ...state.componentProps, variant: value }
  })
})

const stackStyle = { display: 'grid', gap: '12px' }
const controlStyle = { display: 'flex', alignItems: 'center', gap: '8px' }
</script>
