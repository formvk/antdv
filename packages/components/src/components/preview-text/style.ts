import { genStyleHook } from '../../shared'

export const useStyle = genStyleHook('PreviewText', token => {
  const { componentCls, antCls, fontSize, marginXS } = token

  return {
    [componentCls]: {
      fontSize,

      [`${antCls}-tag:not(:last-child)`]: {
        marginInlineEnd: marginXS,
      },
    },
  }
})
