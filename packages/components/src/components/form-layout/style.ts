import { genStyleHook } from '../../shared'

const basePrefixOf = (prefixCls: string) => `.${prefixCls.replace(/-layout$/, '')}`

export const useStyle = genStyleHook('FormLayout', token => {
  const { componentCls, margin } = token
  const formCls = `${basePrefixOf(token.prefixCls)}-form`
  const itemCls = `${basePrefixOf(token.prefixCls)}-item`

  return {
    [componentCls]: {
      display: 'flex',
      flexDirection: 'column',
      gap: 0,

      [`&${formCls}-inline`]: {
        flexWrap: 'wrap',
        flexDirection: 'row',
        alignItems: 'flex-start',

        // Form 会在 FormLayout 内先渲染一层 component（默认 form），
        // 用 display: contents 让它不打断外层 flex，字段才能横向排列
        [`> *:not(${itemCls})`]: {
          display: 'contents',
        },

        [`${itemCls}-layout-inline`]: {
          flex: 'none',
          marginInlineEnd: margin,
          marginBottom: 0,
        },
      },

      [`&${formCls}-rtl`]: {
        direction: 'rtl',
      },
    },
  }
})
