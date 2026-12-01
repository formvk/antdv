<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
      </Form>
      <div :style="actionStyle">
        <Button @click="handleSetValues">setValues</Button>
        <Button @click="handleReadValues">读取 values</Button>
        <Button @click="handleSetValuesIn">setValuesIn</Button>
        <Button @click="handleSetFieldState">setFieldState</Button>
        <Button @click="handleValidate">validate</Button>
        <Button @click="handleReset">reset</Button>
      </div>
      <pre v-if="output" :style="preStyle">{{ output }}</pre>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { Button } from 'antdv-next'
import { ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  username: f.Input({ title: '用户名', required: true }),
  age: f.InputNumber({ title: '年龄', minimum: 18, componentProps: { style: { width: '100%' } } }),
  city: f.Input({ title: '城市' }),
})

const form = createForm()
const output = ref('')

const handleSetValues = () => {
  form.setValues({ username: 'Alice', age: 28, city: '杭州' })
  output.value = ''
}

const handleReadValues = () => {
  output.value = JSON.stringify(form.values, null, 2)
}

const handleSetValuesIn = () => {
  form.setValuesIn('city', '上海')
  output.value = ''
}

const handleSetFieldState = () => {
  form.setFieldState('username', state => {
    state.title = '账号'
  })
  output.value = ''
}

const handleValidate = () => {
  form
    .validate()
    .then(() => {
      output.value = '校验通过'
    })
    .catch(() => {
      output.value = '校验失败，错误已写入对应字段'
    })
}

const handleReset = () => {
  form.reset()
  output.value = '已重置为初始值'
}

const stackStyle = { display: 'grid', gap: '12px' }
const actionStyle = { display: 'flex', flexWrap: 'wrap', gap: '8px' }
const preStyle = {
  margin: 0,
  padding: '12px',
  borderRadius: '6px',
  background: 'var(--vp-c-bg-soft, #f5f5f5)',
  fontSize: '12px',
  whiteSpace: 'pre-wrap',
}
</script>
