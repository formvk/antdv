<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
      </Form>
      <div :style="actionStyle">
        <Button @click="handleSetEmail">setValuesIn('profile.contact.email')</Button>
        <Button @click="handleSetSkill">setValuesIn('skills.1')</Button>
        <Button @click="handleGetProfile">getValuesIn('profile')</Button>
        <Button @click="handleValidateSkills">validate('skills.*')</Button>
        <Button @click="handleReadValues">读取 values</Button>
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
  profile: f.Object({
    name: f.Input({ title: '姓名' }),
    contact: f.Object({
      email: f.Input({ title: '邮箱' }),
    }),
  }),
  skills: f.ArrayItems(f.Input({ title: '技能' }), {
    properties: {
      add: f.Addition({ title: '新增技能' }),
    },
  }),
})

const form = createForm({
  values: {
    profile: { name: 'Alice', contact: { email: 'alice@example.com' } },
    skills: ['React'],
  },
})
const output = ref('')

const handleSetEmail = () => {
  form.setValuesIn('profile.contact.email', 'bob@example.com')
}

const handleSetSkill = () => {
  form.setValuesIn('skills.1', 'TypeScript')
}

const handleGetProfile = () => {
  output.value = JSON.stringify(form.getValuesIn('profile'), null, 2)
}

const handleValidateSkills = () => {
  form
    .validate('skills.*')
    .then(() => {
      output.value = 'skills 校验通过'
    })
    .catch(() => {
      output.value = 'skills 校验失败'
    })
}

const handleReadValues = () => {
  output.value = JSON.stringify(form.values, null, 2)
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
