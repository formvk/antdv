<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <div :style="hintStyle">
        嵌套对象会生成带前缀的字段路径，每个字段下方展示内核中的完整 path；提交值仍按对象结构返回。
      </div>
      <Form :form="form" layout="vertical" :style="{ maxWidth: '520px' }">
        <SchemaField :schema="schema" />
        <Submit @submit="handleSubmit">提交</Submit>
      </Form>
      <pre v-if="submitted" :style="preStyle">{{ submitted }}</pre>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, FormItem, Input, Submit } from '@formvk/antdv'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: { Input },
  voidComponents: { FormItem },
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  nickname: f.Input({
    title: '昵称',
    reactions: [
      field => {
        field.setDescription(`字段路径：${field.path.toString()}`)
      },
    ],
  }),
  profile: f.Object({
    name: f.Input({
      title: '姓名',
      required: true,
      reactions: [
        field => {
          field.setDescription(`字段路径：${field.path.toString()}`)
        },
      ],
    }),
    address: f.Object({
      city: f.Input({
        title: '城市',
        required: true,
        reactions: [
          field => {
            field.setDescription(`字段路径：${field.path.toString()}`)
          },
        ],
      }),
      street: f.Input({
        title: '街道',
        reactions: [
          field => {
            field.setDescription(`字段路径：${field.path.toString()}`)
          },
        ],
      }),
    }),
  }),
})

const form = createForm({
  values: {
    nickname: 'Alice',
    profile: {
      name: '张三',
      address: { city: '杭州', street: '文三路' },
    },
  },
})

const submitted = ref('')
const handleSubmit = (values: any) => {
  submitted.value = JSON.stringify(values, null, 2)
}

const stackStyle = { display: 'grid', gap: '12px' }
const hintStyle = { color: 'var(--vp-c-text-2, #666)' }
const preStyle = {
  margin: 0,
  padding: '12px',
  borderRadius: '8px',
  background: 'var(--vp-c-bg-soft, #fafafa)',
  fontSize: '12px',
  whiteSpace: 'pre-wrap',
}
</script>
