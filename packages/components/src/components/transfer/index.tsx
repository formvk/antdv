import { isVoidField } from '@formvk/core'
import { connect, mapModelValue, mapProps } from '@formvk/vue'
import { Transfer as AntTransfer } from 'antdv-next'
import type { TransferProps } from 'antdv-next'
import { defineComponent } from 'vue'

const renderTitle = (item: any) => item.title ?? null

const TransferWrapper = defineComponent<TransferProps>({
  name: 'Transfer',
  inheritAttrs: false,
  setup(_, { attrs }) {
    return () => {
      const { dataSource: rawDataSource, targetKeys, 'onUpdate:targetKeys': onUpdateTargetKeys, ...rest } = attrs
      const dataSource = (rawDataSource ?? []) as any[]
      const normalized = dataSource.map(item =>
        Object.assign({}, item, {
          key: item.key ?? item.value,
          title: item.title ?? item.label,
        })
      )
      return (
        <AntTransfer
          {...rest}
          render={(rest.render as any) || renderTitle}
          dataSource={normalized}
          targetKeys={Array.isArray(targetKeys) ? targetKeys : []}
          onUpdate:targetKeys={onUpdateTargetKeys as any}
        />
      )
    }
  },
})

export const Transfer = connect(
  TransferWrapper,
  mapModelValue('targetKeys'),
  mapProps((props, field) => {
    if (isVoidField(field) || !field) return props
    // schema 通过 enum 声明数据源时，把 field.dataSource 同步为 dataSource；
    // 直接写在 componentProps 里的 dataSource 保持不变
    if (!field.dataSource?.length) return props
    return {
      ...props,
      dataSource: field.dataSource.map((item: any) =>
        Object.assign({}, item, {
          title: item.title || item.label,
          key: item.key || item.value,
        })
      ),
    }
  })
)
