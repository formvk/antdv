<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <div :style="hintStyle">
        decoratorProps.feedbackIcon 会替换控件右侧的状态图标，feedbackStatus 与 feedbackText 控制颜色和文案。
      </div>
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
      </Form>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  error: f.Input({
    title: 'error',
    decoratorProps: {
      feedbackStatus: 'error',
      feedbackText: '校验失败，请检查该字段',
      feedbackIcon: '✕',
    },
  }),
  success: f.Input({
    title: 'success',
    decoratorProps: {
      feedbackStatus: 'success',
      feedbackText: '校验通过',
      feedbackIcon: '✓',
    },
  }),
  warning: f.Input({
    title: 'warning',
    decoratorProps: {
      feedbackStatus: 'warning',
      feedbackText: '存在风险，请确认',
      feedbackIcon: '!',
    },
  }),
})

const form = createForm()

const stackStyle = { display: 'grid', gap: '12px' }
const hintStyle = { color: 'var(--vp-c-text-2, #666)' }
</script>
