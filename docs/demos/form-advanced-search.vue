<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" :style="formStyle" @auto-submit="handleSubmit">
        <SchemaField :schema="schema" />
        <div :style="actionStyle">
          <Submit>搜索</Submit>
          <Reset>清空</Reset>
          <Button type="link" @click="expand = !expand">{{ expand ? '收起' : '展开' }}</Button>
        </div>
      </Form>
      <div :style="resultStyle">{{ result ? `搜索条件：${result}` : '搜索结果列表' }}</div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, Reset, Submit, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { Button } from 'antdv-next'
import { computed, ref } from 'vue'
import type { CSSProperties } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

const createSearchSchema = (count: number) =>
  createSchema({
    grid: f.FormGrid({
      componentProps: {
        minWidth: 220,
        minColumns: 1,
        maxColumns: 3,
        colWrap: true,
      },
      properties: Object.fromEntries(
        Array.from({ length: count }, (_, index) => {
          const key = `field-${index}`
          const title = `字段 ${index}`
          return [
            key,
            index % 3 === 1
              ? f.Select({
                  title,
                  required: true,
                  enum: [
                    { label: '选项一', value: '1' },
                    { label: '选项二', value: '2' },
                  ],
                })
              : f.Input({ title, required: true }),
          ]
        })
      ),
    }),
  })

const form = createForm()
const expand = ref(false)
const result = ref('')
const schema = computed(() => createSearchSchema(expand.value ? 10 : 6))

const handleSubmit = (values: any) => {
  result.value = JSON.stringify(values)
}

const stackStyle = { display: 'grid', gap: '16px' }
const formStyle = {
  background: 'var(--vp-c-bg-soft, #f5f5f5)',
  borderRadius: '8px',
  padding: '24px',
}
const actionStyle = { display: 'flex', justifyContent: 'flex-end', gap: '8px' }
const resultStyle: CSSProperties = {
  lineHeight: '120px',
  textAlign: 'center',
  background: 'var(--vp-c-bg-soft, #f5f5f5)',
  borderRadius: '8px',
}
</script>
