<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Button style="justify-self: start" @click="scrollTo(fieldIds.bio)">滚动到个人简介</Button>
      <div :style="scrollContainerStyle">
        <Form :form="form" :label-col="6" :wrapper-col="14" scroll-to-first-error>
          <SchemaField :schema="schema" />
          <Button type="primary" html-type="submit">提交</Button>
        </Form>
      </div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { Button } from 'antdv-next'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const fieldIds: Record<string, string> = {
  username: 'scroll-to-username',
  bio: 'scroll-to-bio',
}

const schema = createSchema({
  username: f.Input({
    title: '用户名',
    required: true,
    componentProps: { id: fieldIds.username } as any,
  }),
  occupation: f.Select({
    title: '职业',
    enum: [
      { label: '设计师', value: 'designer' },
      { label: '开发者', value: 'developer' },
      { label: '产品经理', value: 'product-manager' },
    ],
  }),
  motto: f.TextArea({ title: '座右铭', componentProps: { rows: 3 } }),
  bio: f.TextArea({
    title: '个人简介',
    required: true,
    componentProps: { id: fieldIds.bio, rows: 5 } as any,
  }),
})

const form = createForm()

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

const stackStyle = { display: 'grid', gap: '12px' }
const scrollContainerStyle = { maxHeight: '320px', overflow: 'auto', paddingRight: '8px' }
</script>
