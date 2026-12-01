<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical" @auto-submit="handleSubmit">
        <SchemaField :schema="schema" />
        <Submit block>登录</Submit>
      </Form>
      <div :style="linkStyle">还没有账号？<a>立即注册</a></div>
      <div v-if="result" :style="resultStyle">{{ result }}</div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ref } from 'vue'
import type { CSSProperties } from 'vue'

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
    componentProps: { placeholder: '用户名' },
  }),
  password: f.Password({
    title: '密码',
    required: true,
    componentProps: { placeholder: '密码', checkStrength: false },
  }),
  remember: f.Checkbox({
    content: '记住我',
  }),
})

const form = createForm({ values: { remember: true } })
const result = ref('')

const handleSubmit = (values: any) => {
  result.value = JSON.stringify(values)
}

const stackStyle = { display: 'grid', gap: '12px', maxWidth: '360px' }
const linkStyle: CSSProperties = { textAlign: 'center', color: 'var(--vp-c-text-2, #666)' }
const resultStyle = { color: 'var(--vp-c-green-1, #389e0d)' }
</script>
