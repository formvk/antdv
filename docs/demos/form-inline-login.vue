<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="inline" @auto-submit="handleSubmit">
        <SchemaField :schema="schema" />
        <Submit>登录</Submit>
      </Form>
      <div v-if="result" :style="resultStyle">{{ result }}</div>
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

const schema = createSchema({
  username: f.Input({
    title: '用户名',
    required: true,
    decoratorProps: { label: ' ' },
    componentProps: { placeholder: '用户名' },
  }),
  password: f.Password({
    title: '密码',
    required: true,
    decoratorProps: { label: ' ' },
    componentProps: { placeholder: '密码', checkStrength: false },
  }),
})

const form = createForm()
const result = ref('')

const handleSubmit = (values: any) => {
  result.value = JSON.stringify(values)
}

const stackStyle = { display: 'grid', gap: '12px' }
const resultStyle = { color: 'var(--vp-c-green-1, #389e0d)' }
</script>
