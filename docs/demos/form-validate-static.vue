<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <div :style="hintStyle">
        表单已预填一组非法值，点击「提交」即可看到 required、format（email）、pattern、minLength 的错误文案。
      </div>
      <Form :form="form" layout="vertical" @auto-submit="handleSubmit" @auto-submit-failed="handleFailed">
        <SchemaField :schema="schema" />
        <Submit>提交</Submit>
      </Form>
      <div v-if="result" :style="{ color: success ? successColor : errorColor }">{{ result }}</div>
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
    validator: [
      { minLength: 3, maxLength: 12, message: '用户名长度需在 3~12 个字符之间' },
      { pattern: '^[a-zA-Z0-9_]+$', message: '用户名只能包含字母、数字和下划线' },
    ],
  }),
  email: f.Input({
    title: '邮箱',
    required: true,
    format: 'email',
  }),
  // Schema 顶层的 pattern 是交互模式（editable/readPretty 等），正则校验要写在 validator 规则里
  website: f.Input({
    title: '个人网站',
    decoratorProps: { extra: '以 http:// 或 https:// 开头' },
    validator: { pattern: '^https?://.+', message: '请输入以 http(s):// 开头的地址' },
  }),
  bio: f.Input({
    title: '个人简介',
    minLength: 10,
    decoratorProps: { extra: '至少 10 个字符' },
  }),
})

const form = createForm({
  values: {
    username: 'a!',
    email: 'not-an-email',
    website: 'formvk.dev',
    bio: '太短了',
  },
})
const result = ref('')
const success = ref(false)

const handleSubmit = (values: any) => {
  result.value = `校验通过：${JSON.stringify(values)}`
  success.value = true
}

const handleFailed = (feedbacks: any[]) => {
  const messages = feedbacks.map(item => item.messages?.join('、')).filter(Boolean)
  result.value = `校验失败（${messages.length} 条）：${messages.join('；')}`
  success.value = false
}

const stackStyle = { display: 'grid', gap: '12px' }
const hintStyle = { color: 'var(--vp-c-text-2, #666)' }
const successColor = 'var(--vp-c-green-1, #389e0d)'
const errorColor = 'var(--vp-c-red-1, #cf1322)'
</script>
