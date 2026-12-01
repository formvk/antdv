<template>
  <OptionsProvider>
    <div :style="containerStyle">
      <div :style="captionStyle">受限宽度容器（420px），labelWidth 为 120px</div>
      <Form :form="form" :label-width="120">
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

const longLabel = '这是一个很长很长的标签文本，用来演示换行与省略效果'

const schema = createSchema({
  wrapped: f.Input({
    title: longLabel,
    decoratorProps: { labelWrap: true, extra: 'labelWrap: true，label 换行展示' },
  }),
  ellipsis: f.Input({
    title: longLabel,
    decoratorProps: { labelWrap: false, extra: 'labelWrap: false，label 单行省略' },
  }),
})

const form = createForm()
const containerStyle = {
  width: '420px',
  maxWidth: '100%',
  padding: '12px',
  border: '1px dashed var(--vp-c-border, #d9d9d9)',
  borderRadius: '8px',
}
const captionStyle = { marginBottom: '12px', color: 'var(--vp-c-text-2, #666)', fontSize: '13px' }
</script>
