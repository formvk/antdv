import { defineComponent, shallowRef, watch } from 'vue'
import type { PropType, VNodeChild } from 'vue'

import { cls } from '../../shared'

// 帮助信息收起 / 展开动画：容器常驻，切换 open 类触发 grid-template-rows 过渡；
// 收起时保留上一次的文本，保证收缩过程中内容仍然可见。
export const Help = defineComponent({
  name: 'FormItemHelp',
  props: {
    prefixCls: { type: String, required: true },
    status: String,
    text: { type: null as unknown as PropType<VNodeChild>, default: undefined },
  },
  setup(props) {
    // 记录上一次非空文本，用于收起动画期间继续展示
    const lastText = shallowRef<VNodeChild>(props.text)
    watch(
      () => props.text,
      text => {
        if (text) lastText.value = text
      }
    )

    return () => {
      const open = !!props.text
      return (
        <div
          aria-hidden={!open}
          class={cls({
            [`${props.prefixCls}-help`]: true,
            [`${props.prefixCls}-${props.status}-help`]: !!props.status,
            [`${props.prefixCls}-help-open`]: open,
          })}
        >
          <div class={`${props.prefixCls}-help-content`}>{props.text || lastText.value}</div>
        </div>
      )
    }
  },
})
