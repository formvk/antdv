import type { GenerateStyle } from '../../../shared'

export const getAnimationStyle: GenerateStyle = token => {
  const { componentCls, motionDurationMid, motionEaseInOut } = token
  const helpCls = `${componentCls}-help`
  const duration = motionDurationMid ?? '0.2s'
  const easing = motionEaseInOut ?? 'cubic-bezier(0.645, 0.045, 0.355, 1)'

  return {
    [componentCls]: {
      // 帮助信息出现时 margin 同步过渡，避免反馈信息高度变化带来的跳动
      transition: `margin-bottom ${duration} ${easing}`,

      [helpCls]: {
        display: 'grid',
        gridTemplateRows: '0fr',
        opacity: 0,
        transform: 'translateY(-5px)',
        pointerEvents: 'none',
        transition: `grid-template-rows ${duration} ${easing}, opacity ${duration} ${easing}, transform ${duration} ${easing}, color 0.3s ${easing}`,

        '&-open': {
          gridTemplateRows: '1fr',
          opacity: 1,
          transform: 'translateY(0)',
          pointerEvents: 'auto',
        },

        '&-content': {
          minWidth: 0,
          minHeight: 0,
          overflow: 'hidden',
        },
      },
    },
  }
}
