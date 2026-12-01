<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" layout="vertical">
        <SchemaField :schema="schema" />
        <FormConsumer v-slot="{ form: consumerForm }">
          <pre :style="preStyle">
Name Value: {{ consumerForm.getValuesIn('name') ?? '' }}
Custom Value: name: {{ consumerForm.getValuesIn('name') ?? '' }}</pre>
        </FormConsumer>
      </Form>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { FormConsumer, createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  name: f.Input({ title: '姓名（监听）' }),
  age: f.InputNumber({ title: '年龄（不监听）', componentProps: { style: { width: '100%' } } }),
})

const form = createForm()

const stackStyle = { display: 'grid', gap: '12px' }
const preStyle = {
  margin: 0,
  padding: '12px',
  borderRadius: '6px',
  background: 'var(--vp-c-bg-soft, #f5f5f5)',
  fontSize: '12px',
}
</script>
