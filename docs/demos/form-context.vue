<template>
  <OptionsProvider>
    <div :style="stackStyle">
      <Form :form="form" @auto-submit="handleSubmit">
        <SchemaField :schema="mainSchema" />
        <div :style="actionStyle">
          <Button type="primary" html-type="submit">提交分组</Button>
          <Button @click="popup.open()">新增成员</Button>
        </div>
      </Form>
      <div>
        <div :style="listTitleStyle">成员列表</div>
        <div v-if="users.length">
          <div v-for="user in users" :key="user.id">{{ `${user.name} - ${user.age}` }}</div>
        </div>
        <div v-else :style="emptyStyle">暂无成员</div>
      </div>
      <PopupForm type="modal" :popup="popup" title="新增成员" :schema="userSchema" />
      <div v-if="result">主表单提交：{{ result }}</div>
    </div>
  </OptionsProvider>
</template>

<script setup lang="ts">
import { Form, PopupForm, arrayComponents, fieldComponents, voidComponents } from '@formvk/antdv'
import { PopupModel } from '@formvk/models'
import { createForm, createSchema, createSchemaOptions, SchemaField } from '@formvk/vue'
import { Button } from 'antdv-next'
import { ref } from 'vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  arrayComponents,
  defaultDecorator: 'FormItem',
})

interface IUserValue {
  id: string
  name?: string
  age?: number
}

const mainSchema = createSchema({
  group: f.Input({ title: '分组名称', required: true }),
})

const userSchema = createSchema({
  name: f.Input({ title: '用户名', required: true }),
  age: f.InputNumber({ title: '年龄', required: true }),
})

const form = createForm()
const users = ref<IUserValue[]>([])
const result = ref('')

// 弹窗表单提交后回写主表单所在页面的数据，实现多表单联动
const popup = new PopupModel((values: Record<string, unknown>) => {
  users.value = [...users.value, { ...(values as Omit<IUserValue, 'id'>), id: `${Date.now()}-${users.value.length}` }]
  return Promise.resolve(true)
})

const handleSubmit = (values: any) => {
  result.value = JSON.stringify(values)
}

const stackStyle = { display: 'grid', gap: '12px' }
const actionStyle = { display: 'flex', gap: '8px' }
const listTitleStyle = { fontWeight: 600, marginBottom: '8px' }
const emptyStyle = { color: 'var(--vp-c-text-2, #666)' }
</script>
