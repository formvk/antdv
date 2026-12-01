<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
        <Checkbox v-model:checked="required">昵称必填</Checkbox>
        <Button style="margin-top: 12px; justify-self: start" type="primary" @click="handleValidate">校验</Button>
      </Form>
      <div v-if="result">{{ result }}</div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { Button, Checkbox } from 'antdv-next'
import { ref, watch } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  username: f.Input({ title: '姓名', required: true }),
  nickname: f.Input({ title: '昵称' }),
})

const form = createForm()
const required = ref(false)
const result = ref('')

watch(required, value => {
  // 动态修改字段的 required 状态并立即重新校验
  form.setFieldState('nickname', state => {
    state.required = value
  })
  form.validate('nickname').catch(() => {})
})

const handleValidate = () => {
  form
    .validate()
    .then(() => {
      result.value = '校验通过'
    })
    .catch(() => {
      result.value = '校验失败，请检查字段'
    })
}

const stackStyle = { display: 'grid', gap: '12px' }
</script>
