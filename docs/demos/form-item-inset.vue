<template>
  <OptionsProvider>
    <Form :form="form">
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

const selectOptions = [
  { label: '选项一', value: 1 },
  { label: '选项二', value: 2 },
]

const cascaderOptions = [
  {
    label: '浙江',
    value: 'zhejiang',
    children: [
      { label: '杭州', value: 'hangzhou', children: [{ label: '西湖', value: 'xihu' }] },
      { label: '宁波', value: 'ningbo' },
    ],
  },
]

const treeData = [
  {
    label: '研发部',
    value: 'dev',
    children: [{ label: '前端组', value: 'fe' }],
  },
]

const schema = createSchema({
  input: f.Input({
    title: 'Input',
    decoratorProps: { inset: true },
    componentProps: { placeholder: '请输入内容' },
  }),
  affix: f.Input({
    title: 'Input 前后缀',
    decoratorProps: { inset: true },
    componentProps: { allowClear: true, prefix: '￥', placeholder: '0.00' },
  }),
  textArea: f.TextArea({
    title: 'TextArea',
    decoratorProps: { inset: true },
    componentProps: { rows: 2, placeholder: '请输入备注' },
  }),
  inputNumber: f.InputNumber({
    title: 'InputNumber',
    decoratorProps: { inset: true },
    componentProps: { min: 0, max: 100 },
  }),
  select: f.Select({
    title: 'Select',
    enum: selectOptions,
    decoratorProps: { inset: true },
  }),
  cascader: f.Cascader({
    title: 'Cascader',
    enum: cascaderOptions,
    decoratorProps: { inset: true },
  }),
  treeSelect: f.TreeSelect({
    title: 'TreeSelect',
    enum: treeData,
    decoratorProps: { inset: true },
    componentProps: { treeDefaultExpandAll: true },
  }),
  datePicker: f.DatePicker({
    title: 'DatePicker',
    decoratorProps: { inset: true },
    componentProps: { format: 'YYYY-MM-DD' },
  }),
  timePicker: f.TimePicker({
    title: 'TimePicker',
    decoratorProps: { inset: true },
    componentProps: { format: 'HH:mm' },
  }),
})

const form = createForm()
</script>
