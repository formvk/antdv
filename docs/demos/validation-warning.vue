<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical" @auto-submit="handleSubmit">
        <SchemaField :schema="schema" />
        <Submit>提交</Submit>
      </Form>
      <div v-if="result" :style="{ color: 'var(--vp-c-green-1, #389e0d)' }">{{ result }}</div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

const schema = createSchema({
  username: f.Input({
    title: '用户名',
    required: true,
    validator: {
      triggerType: 'onBlur',
      async validator(value: string) {
        if (!value || value !== 'admin') return
        await delay(300)
        return '用户名已被占用'
      },
    },
  }),
  age: f.InputNumber({
    title: '年龄',
    componentProps: { style: { width: '100%' } },
    validator(value: number) {
      if (value != null && value < 18) {
        return { type: 'warning', message: '未成年需要监护人确认' }
      }
    },
  }),
})

const form = createForm()
const result = ref('')

const handleSubmit = (values: any) => {
  result.value = `提交成功：${JSON.stringify(values)}`
}

const stackStyle = { display: 'grid', gap: '12px' }
</script>
