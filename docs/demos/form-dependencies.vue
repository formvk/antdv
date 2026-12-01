<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <div :style="hintStyle">先修改确认密码，再修改密码，观察确认密码的校验反馈随依赖字段更新。</div>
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
  password: f.Password({ title: '密码', required: true }),
  confirm: f.Password({
    title: '确认密码',
    required: true,
    // ctx.form 可读取整表值，实现跨字段校验
    validator(value: any, _rule: any, ctx: any) {
      const values = ctx.form?.values ?? ctx.values ?? {}
      if (value && value !== values.password) return '两次输入的密码不一致'
    },
    // 密码变化时重新校验确认密码，对应 antd 的 dependencies
    reactions: [
      field => {
        const password = field.query('.password').value()
        if (field.value || password) {
          field.validate().catch(() => {})
        }
      },
    ],
  }),
})

const form = createForm()

const stackStyle = { display: 'grid', gap: '12px' }
const hintStyle = { color: 'var(--vp-c-text-2, #666)' }
</script>
