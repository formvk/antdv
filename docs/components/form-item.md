# FormItem

字段装饰器，负责 label、必填标记、tooltip 与校验反馈的展示，并把表单级布局配置应用到单个字段。通常作为 `createSchemaOptions` 的默认装饰器使用：

```ts
import { fieldComponents, voidComponents } from '@formvk/antdv'
import { createSchemaOptions } from '@formvk/vue'

const { OptionsProvider, fragment: f } = createSchemaOptions({
  components: fieldComponents,
  voidComponents,
  defaultDecorator: 'FormItem',
})
```

## 何时使用

- 几乎所有需要 label、校验信息或统一对齐的字段，都应通过默认装饰器包裹 `FormItem`。
- 需要在纯模板中组合自定义字段、又希望复用统一的 label / 反馈布局时，直接使用 `BaseItem`。

## label / tooltip / extra

<demo vue="../demos/form-item-basic.vue" title="label、colon、tooltip、extra、asterisk" description="覆盖 label 展示、冒号、提示与必填星号" />

## addonBefore / addonAfter 与 label 宽度

<demo vue="../demos/form-item-addon.vue" title="addon 与 labelAlign / labelWidth / labelWrap" description="label 前后插槽、对齐方式、固定宽度与换行" />

## wrapper 相关属性

<demo vue="../demos/form-item-width.vue" title="wrapperAlign / wrapperWidth / wrapperWrap / fullness / inset / bordered" description="控制控件区域的对齐、宽度、换行、撑满与边框" />

## inset 内联编辑

`inset` 用于行内编辑或密集表单：移除内部控件自身的边框与焦点阴影，把边框、悬停与聚焦环统一交给 FormItem 外层绘制。

<demo vue="../demos/form-item-inset.vue" title="inset 各控件示例" description="Input、TextArea、InputNumber、Select、Cascader、TreeSelect、DatePicker、TimePicker 的 inset 效果" />

### 覆盖机制

启用 `inset` 后，FormItem 会额外添加 `-fullness`、`-bordered-none`、`-inset` 类，并在聚焦时切换 `-inset-active`：

- 外层：`-inset` 提供 1px 边框、圆角与左内边距；悬停和聚焦时更新边框颜色，并绘制 `controlOutline` 外圈。
- 内层：对下列选择器强制设置 `border: none !important; box-shadow: none !important`，避免与外层边框、焦点环叠加。

| 控件 | 覆盖的选择器 |
| --- | --- |
| Input / TextArea | `.ant-input` |
| Input 前后缀 / allowClear | `.ant-input-affix-wrapper`，内部 `.ant-input` 同时覆盖 |
| InputNumber | `.ant-input-number`，以及 `.ant-input-number-handler` / `.ant-input-number-handler-wrap` |
| DatePicker / TimePicker | `.ant-picker` |
| Select / Cascader / TreeSelect | `.ant-select:not(.ant-select-customize-input)` 根节点；同时保留 `.ant-select-selector` 以兼容旧版结构 |

> antdv-next 1.8 起，Select 系组件的边框直接绘制在 `.ant-select` 根节点上，不再渲染 `.ant-select-selector`，因此覆盖规则同时匹配根节点与 selector。

`bordered: false` 复用同一组 `-bordered-none` 覆盖，因此上述控件在不显示边框时也不会保留内部边框。

尚未适配 inset 的组件包括 Upload、Slider、Switch、Rate、Radio / Checkbox、Mentions、Input.Search / Input.Group 等；它们只会受到外层容器边框的影响，需要时可通过 `class` / `style` 自行补充。

## 校验反馈

<demo vue="../demos/form-item-feedback.vue" title="feedbackStatus / feedbackText / feedbackLayout / feedbackIcon" description="通过下拉框切换 feedbackLayout，表达式会实时同步到所有字段" />

## gridSpan

<demo vue="../demos/form-item-grid-span.vue" title="gridSpan" description="在 FormGrid 中让表单项占据多列" />

## 其他布局属性

<demo vue="../demos/form-item-advanced.vue" title="layout / size / tooltipLayout / tooltipIcon / labelCol / labelStyle / getPopupContainer" description="单项级别的布局与样式覆盖" />

## 属性

Ant Design Vue Next 参考：[FormItem](https://antdv-next.com/components/form)。

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `label` | `VNodeChild \| string` | 标签内容，传 `' '` 可隐藏标签但保留占位 |
| `colon` | `boolean` | 是否显示冒号 |
| `tooltip` | `VNodeChild \| string` | 标签后的提示内容 |
| `tooltipIcon` | `VNodeChild` | 提示图标，默认为 `QuestionFilled` |
| `tooltipLayout` | `'icon' \| 'text'` | 提示展示方式 |
| `layout` | `'vertical' \| 'horizontal' \| 'inline'` | 单项布局，覆盖 FormLayout 配置 |
| `labelAlign` | `'left' \| 'right'` | label 对齐方式 |
| `labelWrap` | `boolean` | label 是否允许换行 |
| `labelWidth` | `number \| string` | label 宽度，`'auto'` 为自适应 |
| `labelCol` | `number` | label 栅格宽度 |
| `labelStyle` | `CSSProperties` | label 自定义样式 |
| `wrapperAlign` | `'left' \| 'right'` | 控件对齐方式 |
| `wrapperWidth` | `number \| string` | 控件宽度，`'auto'` 为自适应 |
| `wrapperWrap` | `boolean` | 控件是否允许换行 |
| `wrapperCol` | `number` | 控件栅格宽度 |
| `wrapperStyle` | `CSSProperties` | 控件自定义样式 |
| `fullness` | `boolean` | 控件是否撑满整行 |
| `inset` | `boolean` | 隐藏两侧留白与边框，呈现内联编辑样式 |
| `bordered` | `boolean` | 是否显示边框，默认 `true` |
| `size` | `'small' \| 'middle' \| 'large'` | 控件尺寸 |
| `addonBefore` | `VNodeChild` | label 前置内容 |
| `addonAfter` | `VNodeChild` | label 后置内容 |
| `extra` | `VNodeChild` | 控件下方的补充说明；Schema 中取字段 `description` |
| `feedbackText` | `VNodeChild \| string[]` | 自定义校验信息，缺省取字段的 errors / warnings / successes |
| `feedbackStatus` | `'error' \| 'warning' \| 'success' \| 'pending'` | 反馈状态，校验中自动为 `pending` |
| `feedbackLayout` | `'loose' \| 'terse' \| 'popover' \| 'none'` | 反馈信息布局 |
| `feedbackIcon` | `VNodeChild` | 自定义反馈图标 |
| `getPopupContainer` | `(node: HTMLElement) => HTMLElement` | 兼容属性，自定义反馈浮层的挂载节点 |
| `asterisk` | `boolean` | 是否显示必填星号，缺省跟随字段 `required` |
| `gridSpan` | `number` | 在 `FormGrid` 中占据的列数 |
| `class` / `style` | `string` / `CSSProperties` | 自定义类名与样式 |

在 Schema 中通过 `decoratorProps` 传入上述属性，例如 `f.Input({ title: '姓名', decoratorProps: { labelWidth: 120 } })`。

### BaseItem

`BaseItem` 是不带字段连接的纯展示版本，属性与 `FormItem` 相同，可用于自定义装饰器或 [Editable](/components/editable) 等内部组合场景。

## 注意事项

- `getPopupContainer` 用于指定提示浮层的挂载节点；未传入时跟随 antd 默认的 body 挂载。
- `feedbackLayout="popover"` 的提示由 `Popover` 渲染，`feedbackText` 为空时不会展示浮层。
