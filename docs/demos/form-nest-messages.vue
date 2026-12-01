<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <div :style="hintStyle">提交后会同时展示必填与自定义校验错误，并附带 profile.xxx 的嵌套路径。</div>
      <Form :form="form" layout="vertical" :style="{ maxWidth: '520px' }">
        <SchemaField :schema="schema" />
        <Submit @submit="handleSubmit" @submit-failed="handleSubmitFailed">提交</Submit>
      </Form>
      <div v-if="errors.length" :style="errorPanelStyle">
        <div :style="errorTitleStyle">嵌套校验错误</div>
        <ul :style="errorListStyle">
          <li v-for="(item, index) in errors" :key="index">
            <code>{{ item.path || '（根路径）' }}</code>：{{ item.messages?.join('；') }}
          </li>
        </ul>
      </div>
      <pre v-if="submitted" :style="preStyle">{{ submitted }}</pre>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, FormItem, Input, Submit } from '@formvk/antdv'
import type { IFormFeedback } from '@formvk/core'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: { Input },
  voidComponents: { FormItem },
  defaultDecorator: 'FormItem',
})

const schema = createSchema({
  profile: f.Object({
    nickname: f.Input({ title: '昵称', required: true }),
    email: f.Input({
      title: '邮箱',
      required: true,
      validator(value) {
        if (value && !String(value).includes('@')) {
          return `邮箱“${value}”缺少 @ 符号`
        }
      },
    }),
    address: f.Object({
      city: f.Input({ title: '城市', required: true }),
    }),
  }),
})

const form = createForm({
  values: {
    profile: {
      email: 'alice',
    },
  },
})
const errors = ref<IFormFeedback[]>([])
const submitted = ref('')

const handleSubmit = (values: any) => {
  errors.value = []
  submitted.value = JSON.stringify(values, null, 2)
}

const handleSubmitFailed = (feedbacks: IFormFeedback[]) => {
  submitted.value = ''
  errors.value = feedbacks
}

const stackStyle = { display: 'grid', gap: '16px' }
const hintStyle = { color: 'var(--vp-c-text-2, #666)' }
const errorPanelStyle = {
  padding: '12px',
  border: '1px solid var(--vp-c-danger-1, #cf1322)',
  borderRadius: '8px',
  background: 'var(--vp-c-danger-soft, rgba(207, 19, 34, 0.06))',
}
const errorTitleStyle = { marginBottom: '8px', fontWeight: 600 }
const errorListStyle = { margin: 0, paddingLeft: '18px' }
const preStyle = {
  margin: 0,
  padding: '12px',
  borderRadius: '8px',
  background: 'var(--vp-c-bg-soft, #fafafa)',
  fontSize: '12px',
  whiteSpace: 'pre-wrap',
}
</script>
