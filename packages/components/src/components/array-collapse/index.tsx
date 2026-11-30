import type { ArrayField } from '@formvk/core'
import type { Schema } from '@formvk/schema'
import { toArr } from '@formvk/shared'
import { RecursionField, useField, useFieldSchema } from '@formvk/vue'
import { Badge, Card, Collapse, Empty } from 'antdv-next'
import type { CollapseProps } from 'antdv-next'
import { computed, defineComponent, ref, watch } from 'vue'

import { cls, isComponentOf, getArrayItemSchema, usePrefixCls } from '../../shared'
import type { ArrayItemSchemaMode } from '../../shared'
import { ArrayBase, ArrayBaseItem } from '../array-base'
import { useStyle } from './style'

export interface IArrayCollapseProps {
  /** 默认展开的面板数量 */
  defaultOpenPanelCount?: number
  accordion?: boolean
  prefixCls?: string
  /** items 为数组时的取值模式，first 固定取第一项，loop 按行索引循环 */
  itemSchemaMode?: ArrayItemSchemaMode
}

const isAdditionComponent = (schema: Schema) => {
  return isComponentOf(schema.component, 'Addition')
}

const isIndexComponent = (schema: Schema) => {
  return isComponentOf(schema.component, 'Index')
}

const isRemoveComponent = (schema: Schema) => {
  return isComponentOf(schema.component, 'Remove')
}

const isMoveUpComponent = (schema: Schema) => {
  return isComponentOf(schema.component, 'MoveUp')
}

const isMoveDownComponent = (schema: Schema) => {
  return isComponentOf(schema.component, 'MoveDown')
}

const isOperationComponent = (schema: Schema) => {
  return (
    isAdditionComponent(schema) || isRemoveComponent(schema) || isMoveDownComponent(schema) || isMoveUpComponent(schema)
  )
}

const takeDefaultActiveKeys = (field: ArrayField, defaultOpenPanelCount = 5) => {
  const dataSource = Array.isArray(field.value) ? field.value : []
  return dataSource.slice(0, defaultOpenPanelCount).map((_, index) => String(field.getRecordKey(index)))
}

const insertActiveKeys = (activeKeys: string[], index: number) => {
  if (activeKeys.length <= index) return activeKeys.concat(String(index))
  return activeKeys.reduce<string[]>((buf, key) => {
    const keyIndex = Number(key)
    if (keyIndex < index) return buf.concat(key)
    if (keyIndex === index) return buf.concat([key, String(keyIndex + 1)])
    return buf.concat(String(keyIndex + 1))
  }, [])
}

export const ArrayCollapse = defineComponent<Omit<CollapseProps, 'activeKey'> & IArrayCollapseProps>({
  name: 'ArrayCollapse',
  inheritAttrs: false,
  props: {
    defaultOpenPanelCount: { type: Number, default: 5 },
    accordion: Boolean,
    prefixCls: String,
    itemSchemaMode: {
      type: String as () => ArrayItemSchemaMode,
      default: 'first',
    },
  },
  setup(props, { attrs }) {
    const field = useField<ArrayField>()
    const schema = useFieldSchema()
    const prefixCls = usePrefixCls('array-collapse', props)
    const hashId = useStyle(prefixCls)
    const activeKeys = ref<string[]>(
      field.value ? takeDefaultActiveKeys(field.value as ArrayField, props.defaultOpenPanelCount) : []
    )

    watch(
      () => (Array.isArray(field.value?.value) ? field.value.value.length : 0),
      () => {
        const currentField = field.value as ArrayField
        if (!currentField) return
        if (!currentField.modified && currentField.value?.length) {
          activeKeys.value = takeDefaultActiveKeys(currentField, props.defaultOpenPanelCount)
        }
      }
    )

    const addition = computed(() =>
      schema.value?.reduceProperties((sum, propertySchema, key) => {
        if (isAdditionComponent(propertySchema)) {
          return <RecursionField schema={propertySchema} name={key} />
        }
        return sum
      }, null)
    )

    const renderPanelTitle = (index: number, items: Schema, headerText: any) => {
      const currentField = field.value as ArrayField
      if (!currentField) return headerText
      const path = currentField.address.concat(index)
      const errors = currentField.form.queryFeedbacks({
        type: 'error',
        address: `${path}.**`,
      })
      return (
        <ArrayBaseItem index={index} record={() => currentField.value?.[index]}>
          {items.properties ? (
            <RecursionField
              schema={items}
              name={index}
              filterProperties={(propertySchema: Schema) => isIndexComponent(propertySchema)}
              onlyRenderProperties
            />
          ) : null}
          {errors.length ? (
            <Badge count={errors.length}>
              <span>{headerText}</span>
            </Badge>
          ) : (
            headerText
          )}
        </ArrayBaseItem>
      )
    }

    const collapseItems = computed(() => {
      const currentField = field.value as ArrayField
      const currentSchema = schema.value
      if (!currentField || !currentSchema) return []
      const dataSource = Array.isArray(currentField.value) ? currentField.value : []
      return dataSource
        .map((item, index) => {
          const itemSchema = getArrayItemSchema(currentSchema.items, index, props.itemSchemaMode)
          if (!itemSchema) return null
          const panelProps = currentField.query(`${currentField.address}.${index}`).get('componentProps')
          const panelSchemaProps = itemSchema.componentProps ?? {}
          const headerText = panelProps?.title ?? panelSchemaProps.title ?? currentField.title
          return {
            key: String(currentField.getRecordKey(index)),
            label: renderPanelTitle(index, itemSchema, headerText),
            content: (
              <ArrayBaseItem index={index} record={item}>
                <RecursionField
                  schema={itemSchema}
                  name={index}
                  filterProperties={(propertySchema: Schema) => {
                    if (isIndexComponent(propertySchema)) return false
                    if (isOperationComponent(propertySchema)) return false
                    return true
                  }}
                />
              </ArrayBaseItem>
            ),
            collapsible: (panelProps?.disabled ?? panelSchemaProps.disabled) ? 'disabled' : undefined,
          }
        })
        .filter(Boolean)
    })

    return () => {
      const currentField = field.value as ArrayField
      if (!currentField) return null
      if (!schema.value) throw new Error('can not found schema object')
      const dataSource = Array.isArray(currentField.value) ? currentField.value : []
      const activeKey = props.accordion ? activeKeys.value[0] : activeKeys.value

      return (
        <ArrayBase
          onAdd={(index: number) => {
            if (currentField.recordKey) {
              const key = String(currentField.getRecordKey(index))
              activeKeys.value = activeKeys.value.includes(key) ? activeKeys.value : activeKeys.value.concat(key)
              return
            }
            activeKeys.value = insertActiveKeys(activeKeys.value, index)
          }}
        >
          {!dataSource.length ? (
            <Card class={cls(`${prefixCls}-item`, hashId.value, attrs.class as string)}>
              <Empty />
            </Card>
          ) : null}
          <Collapse
            {...attrs}
            accordion={props.accordion}
            activeKey={activeKey}
            class={cls(`${prefixCls}-item`, hashId.value, attrs.class as string)}
            items={collapseItems.value as any}
            onUpdate:activeKey={(keys: any) => {
              activeKeys.value = toArr(keys).map(String)
            }}
            onChange={(keys: any) => {
              ;(attrs.onChange as any)?.(keys)
            }}
          />
          {addition.value}
        </ArrayBase>
      )
    }
  },
})
