<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="inline">
        <SchemaField :schema="schema" />
        <ValuesSync :on-change="handleValuesChange" />
      </Form>
      <pre :style="preStyle">{{ JSON.stringify(values, null, 2) }}</pre>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { onFormValuesChange } from '@formvk/core'
import { createForm, createSchema, createSchemaOptions, SchemaField, useFormEffects } from '@formvk/vue'
import { defineComponent, ref } from 'vue'
import type { PropType } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  username: f.Input({ title: '用户名', required: true }),
  profile: f.Object({
    email: f.Input({ title: '邮箱', format: 'email' }),
  }),
})

// 把表单值同步到上层组件的 state
const ValuesSync = defineComponent({
  name: 'ValuesSync',
  props: {
    onChange: { type: Function as PropType<(values: Record<string, unknown>) => void>, required: true },
  },
  setup(props) {
    useFormEffects(form => {
      onFormValuesChange(() => props.onChange(form.values))
    })
    return () => null
  },
})

const form = createForm({
  values: {
    username: 'Ant Design',
    profile: { email: 'antd@example.com' },
  },
})
const values = ref<Record<string, unknown>>(form.values)

const handleValuesChange = (next: Record<string, unknown>) => {
  values.value = next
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
