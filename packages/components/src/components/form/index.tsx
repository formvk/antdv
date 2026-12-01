import type { Form as FormType, IFormFeedback, ObjectField } from '@formvk/core'
import { FormProvider, useParentForm } from '@formvk/vue'
import { defineComponent, h, nextTick, ref } from 'vue'
import type { PropType, VNodeChild } from 'vue'

import { Placeholder } from '../../hooks'
import { FormLayout } from '../form-layout'
import type { IFormLayoutProps } from '../form-layout'

export interface FormProps extends IFormLayoutProps {
  form?: FormType
  component?: any
  onAutoSubmit?: (values: any) => any
  onAutoSubmitFailed?: (feedbacks: IFormFeedback[]) => void
  previewTextPlaceholder?: VNodeChild
  /** 提交失败时滚动并聚焦到第一个错误字段 */
  scrollToFirstError?: boolean
}

export const Form = defineComponent<FormProps>({
  name: 'Form',
  inheritAttrs: false,
  props: {
    form: Object as PropType<FormType>,
    component: { type: [String, Object] as PropType<any>, default: 'form' },
    onAutoSubmit: Function as PropType<(values: any) => any>,
    onAutoSubmitFailed: Function as PropType<(feedbacks: IFormFeedback[]) => void>,
    previewTextPlaceholder: { type: null as unknown as PropType<VNodeChild>, default: undefined },
    scrollToFirstError: { type: Boolean, default: false },
  },
  setup(props, { slots, attrs }) {
    const top = useParentForm()
    const layoutRef = ref<any>()

    const handleSubmitFailed = async (feedbacks: IFormFeedback[]) => {
      props.onAutoSubmitFailed?.(feedbacks)
      if (!props.scrollToFirstError) return
      await nextTick()
      const root = layoutRef.value?.$el as HTMLElement | undefined
      const errorItem = root?.querySelector('.ant-formvk-item-error') as HTMLElement | null
      if (!errorItem) return
      errorItem.scrollIntoView({ behavior: 'smooth', block: 'center' })
      const control = errorItem.querySelector(
        'input, textarea, .ant-select, .ant-picker, .ant-input-number'
      ) as HTMLElement | null
      control?.focus?.()
    }

    const renderContent = (innerForm: FormType | ObjectField) => (
      <Placeholder value={props.previewTextPlaceholder}>
        <FormLayout {...attrs} ref={layoutRef}>
          {h(
            props.component,
            {
              onSubmit(e: Event) {
                e?.stopPropagation?.()
                e?.preventDefault?.()
                innerForm.submit(props.onAutoSubmit).catch(handleSubmitFailed)
              },
            },
            slots.default?.()
          )}
        </FormLayout>
      </Placeholder>
    )

    return () => {
      if (props.form) {
        return <FormProvider form={props.form}>{renderContent(props.form)}</FormProvider>
      }
      const current = top.value
      if (!current) throw new Error('must pass form instance by createForm')
      return renderContent(current)
    }
  },
})
