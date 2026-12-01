import { createSchema } from '@formvk/vue'
import { mount } from '@vue/test-utils'
import { ConfigProvider } from 'antdv-next'
import { describe, expect, it } from 'vitest'
import { nextTick, ref } from 'vue'

import { Form } from '../index'
import { OptionsProvider, SchemaField, createForm, f } from './helpers'

const mountForm = (form: ReturnType<typeof createForm<any>>, schema: any, formProps: Record<string, any> = {}) =>
  mount(
    () => (
      <OptionsProvider>
        <Form form={form} {...formProps}>
          <SchemaField schema={schema} />
        </Form>
      </OptionsProvider>
    ),
    { attachTo: document.body }
  )

describe('SchemaField 基础渲染', () => {
  it('Form size 变化时响应式下传到 FormItem', async () => {
    const form = createForm()
    const schema = createSchema({ name: f.Input({ title: '姓名' }) })
    const size = ref<'small' | 'middle' | 'large'>('small')
    const wrapper = mount(() => (
      <OptionsProvider>
        <Form form={form} size={size.value}>
          <SchemaField schema={schema} />
        </Form>
      </OptionsProvider>
    ))

    await nextTick()
    expect(wrapper.find('.ant-formvk-item').classes()).toContain('ant-formvk-item-size-small')

    size.value = 'large'
    await nextTick()
    expect(wrapper.find('.ant-formvk-item').classes()).toContain('ant-formvk-item-size-large')

    wrapper.unmount()
  })

  it('错误信息容器常驻：校验后展开，清空后收起并保留上一次文本', async () => {
    const form = createForm()
    const schema = createSchema({
      name: f.Input({ title: '姓名', required: true }),
    })
    const wrapper = mountForm(form, schema)
    await new Promise(resolve => setTimeout(resolve, 0))

    const help = () => wrapper.find('.ant-formvk-item-help')
    expect(help().exists()).toBe(true)
    expect(help().classes()).not.toContain('ant-formvk-item-help-open')
    expect(help().attributes('aria-hidden')).toBe('true')

    await form.validate().catch(() => {})
    await nextTick()
    expect(help().classes()).toContain('ant-formvk-item-help-open')
    expect(help().classes()).toContain('ant-formvk-item-error-help')
    expect(help().text()).toMatch(/required/i)
    expect(help().attributes('aria-hidden')).toBe('false')

    form.setValues({ name: 'alice' })
    await form.validate().catch(() => {})
    await nextTick()
    expect(help().classes()).not.toContain('ant-formvk-item-help-open')
    // 收起动画期间沿用上一次的文本
    expect(help().text()).toMatch(/required/i)
    expect(help().attributes('aria-hidden')).toBe('true')

    wrapper.unmount()
  })

  it('渲染 Input / Select，回填初始值并渲染 FormItem 标题', async () => {
    const form = createForm({ values: { name: 'alice', role: 'admin' } })
    const schema = createSchema({
      name: f.Input({ title: '姓名' }),
      role: f.Select({
        title: '角色',
        enum: [
          { label: '管理员', value: 'admin' },
          { label: '访客', value: 'guest' },
        ],
      }),
    })

    const wrapper = mountForm(form, schema)
    await new Promise(resolve => setTimeout(resolve, 0))

    expect(wrapper.text()).toContain('姓名')
    expect(wrapper.text()).toContain('角色')
    const input = wrapper.find('input')
    expect(input.exists()).toBe(true)
    expect((input.element as HTMLInputElement).value).toBe('alice')
    expect(wrapper.html()).toContain('ant-select')

    wrapper.unmount()
  })

  it('readPretty 通过 Text 阅读态组件渲染纯文本，不渲染 input', async () => {
    const form = createForm({ values: { name: 'bob' }, readPretty: true })
    const schema = createSchema({
      name: f.Input({ title: '名称' }),
    })

    const wrapper = mountForm(form, schema)
    await new Promise(resolve => setTimeout(resolve, 0))

    expect(wrapper.text()).toContain('bob')
    expect(wrapper.find('input').exists()).toBe(false)

    wrapper.unmount()
  })

  it('容器组件通过 f 构造（FormGrid / TabPane / CollapsePanel）', async () => {
    const form = createForm()
    const schema = createSchema({
      grid: f.FormGrid({
        properties: {
          g: f.Input({ title: 'G' }),
        },
      }),
      tabs: f.FormTab({
        properties: {
          pane: f.TabPane({
            properties: {
              t: f.Input({ title: 'T' }),
            },
          }),
        },
      }),
      collapse: f.FormCollapse({
        properties: {
          panel: f.CollapsePanel({
            properties: {
              c: f.Input({ title: 'C' }),
            },
          }),
        },
      }),
    })

    const wrapper = mountForm(form, schema)
    await new Promise(resolve => setTimeout(resolve, 0))

    expect(wrapper.html()).toContain('ant-formvk-grid')
    expect(wrapper.html()).toContain('ant-tabs')
    expect(wrapper.html()).toContain('ant-collapse')

    wrapper.unmount()
  })

  it('ConfigProvider 自定义 prefixCls 时类名前缀跟随变化', async () => {
    const form = createForm()
    const schema = createSchema({
      grid: f.FormGrid({
        properties: {
          g: f.Input({ title: 'G' }),
        },
      }),
    })

    const wrapper = mount(
      () => (
        <ConfigProvider prefixCls="ns">
          <OptionsProvider>
            <Form form={form}>
              <SchemaField schema={schema} />
            </Form>
          </OptionsProvider>
        </ConfigProvider>
      ),
      { attachTo: document.body }
    )
    await new Promise(resolve => setTimeout(resolve, 0))

    expect(wrapper.html()).toContain('ns-formvk-grid')
    expect(wrapper.html()).not.toContain('ant-formvk-grid')

    wrapper.unmount()
  })
})
