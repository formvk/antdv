import { connect, mapModelValue } from '@formvk/vue'
import { Switch as AntSwitch } from 'antdv-next'

export const Switch: typeof AntSwitch = connect(AntSwitch, mapModelValue('checked')) as unknown as typeof AntSwitch
