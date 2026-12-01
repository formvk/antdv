<template>
  <OptionsProvider>
    <Form :form="form" style="max-width: 600px">
      <SchemaField :schema="schema" />
    </Form>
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
  defaultStyle: f.Input({ title: '默认样式' }),
  customClass: f.Input({
    title: 'decoratorProps.class',
    decoratorProps: { class: 'form-style-class-demo-blue' },
  }),
  customStyle: f.Input({
    title: 'decoratorProps.style',
    decoratorProps: {
      style: {
        padding: '10px 12px',
        border: '1px solid rgba(250, 173, 20, 0.6)',
        borderRadius: '8px',
        background: 'rgba(250, 173, 20, 0.08)',
      },
    },
  }),
})

const form = createForm()
</script>

<style>
.form-style-class-demo-blue {
  padding: 10px 12px;
  border-radius: 8px;
  background: rgba(22, 119, 255, 0.08);
  box-shadow: inset 3px 0 0 #1677ff;
}
</style>
