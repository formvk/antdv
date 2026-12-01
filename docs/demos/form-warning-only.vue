<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <div :style="hintStyle">
        validator 返回 warning 类型的消息时只写入 warnings，不会进入 errors，因此 form.submit() 仍会成功。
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
import { onMounted, ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  title: f.Input({
    title: '标题',
    required: true,
    description: '少于 5 个字符时给出 warning',
    validator(value: any) {
      if (value && String(value).length < 5) {
        return { type: 'warning', message: '标题偏短，建议至少 5 个字符' }
      }
    },
  }),
})

const form = createForm({ values: { title: 'Hi' } })
const result = ref('')
const success = ref(false)

// 首次挂载先校验一次，让 warning 直接可见
onMounted(() => {
  form.validate('title').catch(() => {})
})

const handleSubmit = (values: any) => {
  result.value = `提交成功（warnings: ${form.warnings.length}）：${JSON.stringify(values)}`
  success.value = true
}

const handleFailed = (feedbacks: any[]) => {
  result.value = `提交被拦截：${feedbacks.length} 个错误`
  success.value = false
}

const stackStyle = { display: 'grid', gap: '12px' }
const hintStyle = { color: 'var(--vp-c-text-2, #666)' }
const successColor = 'var(--vp-c-green-1, #389e0d)'
const errorColor = 'var(--vp-c-red-1, #cf1322)'
</script>
