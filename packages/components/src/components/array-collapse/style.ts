import { genStyleHook } from '../../shared'

export const useStyle = genStyleHook('ArrayCollapse', token => {
  const { componentCls } = token
  return {
    [componentCls]: {
      '&-item': {
        marginBottom: '10px !important',
      },
    },
  }
})
