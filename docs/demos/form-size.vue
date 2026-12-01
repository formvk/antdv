<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <div :style="controlRowStyle">
        <label :style="controlStyle">
          尺寸
          <Segmented v-model:value="size" :options="sizeOptions" />
        </label>
        <label :style="controlStyle">
          交互模式
          <Segmented v-model:value="mode" :options="modeOptions" />
        </label>
      </div>
      <Form :form="form" layout="vertical" :size="size">
        <SchemaField :schema="schema" />
      </Form>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { Segmented } from 'antdv-next'
import { ref, watch } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  username: f.Input({ title: '用户名' }),
  role: f.Select({
    title: '角色',
    enum: [
      { label: '管理员', value: 'admin' },
      { label: '访客', value: 'guest' },
    ],
  }),
  enabled: f.Switch({ title: '启用' }),
})

const form = createForm({
  values: { username: 'Alice', role: 'admin', enabled: true },
})

const size = ref<'small' | 'middle' | 'large'>('middle')
const mode = ref<'editable' | 'disabled' | 'readPretty'>('editable')

const sizeOptions = [
  { label: 'small', value: 'small' },
  { label: 'middle', value: 'middle' },
  { label: 'large', value: 'large' },
]
const modeOptions = [
  { label: 'editable', value: 'editable' },
  { label: 'disabled', value: 'disabled' },
  { label: 'readPretty', value: 'readPretty' },
]

watch(mode, value => form.setPattern(value))

const stackStyle = { display: 'grid', gap: '12px' }
const controlRowStyle = { display: 'flex', flexWrap: 'wrap', gap: '16px' }
const controlStyle = { display: 'flex', alignItems: 'center', gap: '8px' }
</script>
