import { genStyleHook } from '../../shared'

export const useStyle = genStyleHook('PreviewText', token => {
  const { componentCls, antCls, fontSize, fontWeightStrong } = token

  return {
    [componentCls]: {
      fontSize,
      fontWeight: fontWeightStrong,

      [`${antCls}-tag:last-child`]: {
        marginInlineEnd: 0,
      },
    },
  }
})
