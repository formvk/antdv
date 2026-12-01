<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
        <div :style="actionStyle">
          <Button @click="handleSetValues">setValues</Button>
          <Button @click="handleValidate">validate</Button>
          <Button @click="handleReset">reset</Button>
          <Button type="primary" @click="handleSubmit">submit</Button>
        </div>
      </Form>
      <div :style="panelStyle">
        <div :style="panelTitleStyle">当前值</div>
        <pre :style="preStyle">{{ valuesJson }}</pre>
        <div v-if="result" :style="{ color: success ? successColor : errorColor }">{{ result }}</div>
      </div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { Button } from 'antdv-next'
import { computed, ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  username: f.Input({ title: '用户名', required: true }),
  age: f.InputNumber({
    title: '年龄',
    minimum: 18,
    maximum: 60,
    componentProps: { style: { width: '100%' } },
  }),
})

const form = createForm({ values: { username: 'alice', age: 28 } })
const result = ref('')
const success = ref(false)

const valuesJson = computed(() => JSON.stringify(form.values, null, 2))

const setResult = (message: string, ok: boolean) => {
  result.value = message
  success.value = ok
}

const handleSetValues = () => {
  form.setValues({ username: 'bob', age: 35 })
  setResult('form.setValues 已写入 { username: "bob", age: 35 }', true)
}

const handleValidate = async () => {
  try {
    await form.validate()
    setResult('form.validate 校验通过', true)
  } catch (errors) {
    setResult(`form.validate 校验失败：${(errors as any[]).length} 个错误`, false)
  }
}

const handleReset = async () => {
  await form.reset()
  setResult('form.reset 已恢复初始值 { username: "alice", age: 28 }', true)
}

const handleSubmit = async () => {
  try {
    const values = await form.submit()
    setResult(`form.submit 提交成功：${JSON.stringify(values)}`, true)
  } catch (errors) {
    setResult(`form.submit 提交失败：${(errors as any[]).length} 个错误`, false)
  }
}

const stackStyle = { display: 'grid', gap: '16px' }
const actionStyle = { display: 'flex', gap: '8px', flexWrap: 'wrap' }
const panelStyle = {
  padding: '12px',
  border: '1px solid var(--vp-c-border, #d9d9d9)',
  borderRadius: '8px',
  background: 'var(--vp-c-bg-soft, #fafafa)',
}
const panelTitleStyle = { marginBottom: '8px', fontWeight: '600' }
const preStyle = { margin: 0, fontSize: '12px', whiteSpace: 'pre-wrap' }
const successColor = 'var(--vp-c-green-1, #389e0d)'
const errorColor = 'var(--vp-c-red-1, #cf1322)'
</script>
