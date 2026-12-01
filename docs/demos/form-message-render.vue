<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <div :style="hintStyle">
        错误文案会根据当前输入值实时重建：输入 admin 查看占用提示，或输入较短的用户名查看动态文案。
      </div>
      <Form :form="form" layout="vertical" :style="{ maxWidth: '420px' }">
        <SchemaField :schema="schema" />
      </Form>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, FormItem, Input } from '@formvk/antdv'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { onMounted } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: { Input },
  voidComponents: { FormItem },
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  username: f.Input({
    title: '用户名',
    required: true,
    description: '输入 admin 查看占用提示；修改输入后错误文案会同步变化',
    validator(value) {
      if (value === 'admin') {
        return `“${value}” 已被占用，请换一个用户名`
      }
      if (value && String(value).length < 3) {
        return `“${value}” 太短了，至少需要 3 个字符`
      }
    },
  }),
})

const form = createForm({ values: { username: 'admin' } })

onMounted(() => {
  form.validate('username').catch(() => {})
})

const stackStyle = { display: 'grid', gap: '12px' }
const hintStyle = { color: 'var(--vp-c-text-2, #666)' }
</script>
