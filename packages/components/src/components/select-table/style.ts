import { genStyleHook } from '../../shared'

export const useStyle = genStyleHook('SelectTable', token => {
  const { componentCls } = token

  return {
    [componentCls]: {
      [`${componentCls}-search`]: {
        marginBottom: 8,
      },
    },
  }
})
