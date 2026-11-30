import type { Schema } from '@formvk/schema'

/** items 为数组时的取值模式：first 固定取第一项，loop 按索引循环取值 */
export type ArrayItemSchemaMode = 'first' | 'loop'

/**
 * 从数组 Schema 的 items 中取出当前行使用的 schema。
 * - items 不是数组时直接返回
 * - first：始终取第一项，保证所有行结构一致
 * - loop：按 index % items.length 循环，形成 0、1、0、1 的交替结构
 */
export const getArrayItemSchema = (
  items: Schema['items'] | undefined,
  index: number,
  mode: ArrayItemSchemaMode = 'first'
) => {
  if (!items) return undefined
  if (!Array.isArray(items)) return items
  if (!items.length) return undefined
  return mode === 'loop' ? items[index % items.length] : items[0]
}
