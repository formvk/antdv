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
import { InputNumber, Select } from 'antdv-next'
import { defineComponent, h, ref } from 'vue'
import type { PropType } from 'vue'

interface IPriceValue {
  amount?: number
  currency?: string
}

// 组合控件：InputNumber 输入金额，Select 选择币种
const BasePriceInput = defineComponent({
  name: 'BasePriceInput',
  inheritAttrs: false,
  props: {
    modelValue: { type: Object as PropType<IPriceValue>, default: undefined },
  },
  emits: ['update:modelValue'],
  setup(props, { attrs, emit }) {
    const current = () => props.modelValue ?? {}
    return () =>
      h('div', { style: { display: 'flex', width: '100%' } }, [
        h(InputNumber, {
          ...attrs,
          style: { flex: 1 },
          value: current().amount,
          'onUpdate:value': (amount: number | null) =>
            emit('update:modelValue', { ...current(), amount: amount ?? undefined }),
        }),
        h(Select, {
          style: { width: '90px' },
          value: current().currency ?? 'CNY',
          options: [
            { label: '¥', value: 'CNY' },
            { label: '$', value: 'USD' },
          ],
          'onUpdate:value': (currency: any) => emit('update:modelValue', { ...current(), currency }),
        }),
      ])
  },
})

// 通过 connect 注入 value / onChange，mapProps 负责把字段状态映射到组件
const PriceInput = connect(
  BasePriceInput,
  mapProps((props: Record<string, any>) => props)
)

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: { ...fieldComponents, PriceInput },
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  product: f.Input({ title: '商品名称', required: true }),
  price: f.PriceInput({ title: '价格', required: true }),
})

const form = createForm()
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
