<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const values = { tuple: ['张三', '28', '李四', '30'] }
const createItems = () => [f.Input({ title: '姓名' }), f.Input({ title: '年龄' })]

const firstForm = createForm({ values })
const firstSchema = createSchema({
  tuple: f.ArrayItems(createItems()),
})

const loopForm = createForm({ values })
const loopSchema = createSchema({
  tuple: f.ArrayItems(createItems(), {
    componentProps: { itemSchemaMode: 'loop' },
  }),
})
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start">
    <div style="flex: 1; min-width: 260px">
      <h4 style="margin: 0 0 12px">默认 first：每行都取第一项 schema</h4>
      <OptionsProvider>
        <Form :form="firstForm">
          <SchemaField :schema="firstSchema" />
        </Form>
      </OptionsProvider>
    </div>
    <div style="flex: 1; min-width: 260px">
      <h4 style="margin: 0 0 12px">loop：按 0、1、0、1 循环取 schema</h4>
      <OptionsProvider>
        <Form :form="loopForm">
          <SchemaField :schema="loopSchema" />
        </Form>
      </OptionsProvider>
    </div>
  </div>
</template>
