import { createSchema } from '@formvk/vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { Form } from '../index'
import { OptionsProvider, SchemaField, createForm, f } from './helpers'

const countInputs = (html: string) => (html.match(/<input /g) || []).length
const inputValues = (wrapper: ReturnType<typeof mount>) =>
  wrapper.findAll('input').map(input => (input.element as HTMLInputElement).value)
const labelTexts = (wrapper: ReturnType<typeof mount>) =>
  wrapper.findAll('.ant-formvk-item-label').map(label => label.text().replace(/[:*]/g, '').trim())

describe('ArrayItems', () => {
  it('对象数组 push/remove 与原始数组 push 后正确渲染', async () => {
    const form = createForm({
      values: {
        users: [{ name: 'a' }],
        tags: ['x'],
      },
    })
    const schema = createSchema({
      users: f.ArrayItems(f.Object({ name: f.Input({ title: '姓名' }) })),
      tags: f.ArrayItems(f.Input()),
    })

    const wrapper = mount(() => (
      <OptionsProvider>
        <Form form={form}>
          <SchemaField schema={schema} />
        </Form>
      </OptionsProvider>
    ))

    await new Promise(resolve => setTimeout(resolve, 0))
    expect(countInputs(wrapper.html())).toBe(2)
    expect(inputValues(wrapper)).toContain('a')

    const usersField = form.query('users').take() as any
    await usersField.push({ name: 'b' })
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(countInputs(wrapper.html())).toBe(3)
    expect(inputValues(wrapper)).toContain('b')

    await usersField.remove(0)
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(countInputs(wrapper.html())).toBe(2)
    expect(inputValues(wrapper)).not.toContain('a')
    expect(inputValues(wrapper)).toContain('b')

    const tagsField = form.query('tags').take() as any
    await tagsField.push('y')
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(countInputs(wrapper.html())).toBe(3)
    expect(inputValues(wrapper)).toContain('y')

    wrapper.unmount()
  })

  it('items 为数组时各数组组件按索引渲染', async () => {
    const factories = {
      ArrayItems: () => f.ArrayItems([f.Input({ title: '姓名' }), f.Input({ title: '年龄' })]),
      ArrayCards: () => f.ArrayCards([f.Input({ title: '姓名' }), f.Input({ title: '年龄' })]),
      ArrayCollapse: () => f.ArrayCollapse([f.Input({ title: '姓名' }), f.Input({ title: '年龄' })]),
      ArrayTabs: () => f.ArrayTabs([f.Input({ title: '姓名' }), f.Input({ title: '年龄' })]),
    }

    const cases = Object.entries(factories).map(([name, createSchemaNode]) => {
      const form = createForm({ values: { tuple: ['a', 'b'] } })
      const schema = createSchema({ tuple: createSchemaNode() })
      const wrapper = mount(() => (
        <OptionsProvider>
          <Form form={form}>
            <SchemaField schema={schema} />
          </Form>
        </OptionsProvider>
      ))
      return { name, wrapper }
    })

    await new Promise(resolve => setTimeout(resolve, 0))
    for (const { name, wrapper } of cases) {
      expect(inputValues(wrapper), name).toEqual(['a', 'b'])
      wrapper.unmount()
    }
  })

  it('items 数组默认固定使用第一项 schema', async () => {
    const form = createForm({ values: { tuple: ['a', 'b', 'c', 'd'] } })
    const schema = createSchema({
      tuple: f.ArrayItems([f.Input({ title: '姓名' }), f.Input({ title: '年龄' })]),
    })
    const wrapper = mount(() => (
      <OptionsProvider>
        <Form form={form}>
          <SchemaField schema={schema} />
        </Form>
      </OptionsProvider>
    ))

    await new Promise(resolve => setTimeout(resolve, 0))
    expect(labelTexts(wrapper)).toEqual(['姓名', '姓名', '姓名', '姓名'])
    expect(inputValues(wrapper)).toEqual(['a', 'b', 'c', 'd'])
    wrapper.unmount()
  })

  it('itemSchemaMode="loop" 时按 0101 循环使用 items schema', async () => {
    const form = createForm({ values: { tuple: ['a', 'b', 'c', 'd'] } })
    const schema = createSchema({
      tuple: f.ArrayItems([f.Input({ title: '姓名' }), f.Input({ title: '年龄' })], {
        componentProps: { itemSchemaMode: 'loop' },
      }),
    })
    const wrapper = mount(() => (
      <OptionsProvider>
        <Form form={form}>
          <SchemaField schema={schema} />
        </Form>
      </OptionsProvider>
    ))

    await new Promise(resolve => setTimeout(resolve, 0))
    expect(labelTexts(wrapper)).toEqual(['姓名', '年龄', '姓名', '年龄'])
    expect(inputValues(wrapper)).toEqual(['a', 'b', 'c', 'd'])
    wrapper.unmount()
  })
})
