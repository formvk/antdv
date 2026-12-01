<template>
  <OptionsProvider>
    <Form :form="form" layout="vertical" :style="{ maxWidth: '720px' }">
      <SchemaField :schema="schema" />
    </Form>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Addition, ArrayCards, ArrayItems, Form, FormItem, Index, Input, Remove, Select } from '@formvk/antdv'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: { Input, Select },
  voidComponents: { FormItem, Index, Addition, Remove },
  arrayComponents: { ArrayCards, ArrayItems },
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  projects: f.ArrayCards(
    f.Object({
      index: f.Index(),
      name: f.Input({ title: '项目名称', required: true }),
      type: f.Select({
        title: '项目类型',
        enum: [
          { label: 'Web 应用', value: 'web' },
          { label: '移动端', value: 'mobile' },
          { label: '数据服务', value: 'data' },
        ],
      }),
      owner: f.Object({
        name: f.Input({ title: '负责人' }),
        phone: f.Input({ title: '联系电话' }),
      }),
      tasks: f.ArrayItems(
        f.Object({
          title: f.Input({ title: '任务名称' }),
          removeTask: f.Remove({ title: '删除任务' }),
        }),
        {
          properties: {
            addTask: f.Addition({ title: '新增任务' }),
          },
        }
      ),
      remove: f.Remove({ title: '删除项目' }),
    }),
    {
      properties: {
        add: f.Addition({ title: '新增项目' }),
      },
    }
  ),
})

const form = createForm({
  values: {
    projects: [
      {
        name: '官网改版',
        type: 'web',
        owner: { name: 'Alice', phone: '13800000000' },
        tasks: [{ title: '需求评审' }, { title: '视觉设计' }],
      },
    ],
  },
})
</script>
