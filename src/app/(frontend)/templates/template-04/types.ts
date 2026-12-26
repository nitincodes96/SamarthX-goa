import type { Page } from '@/payload-types'

export type PageBlock = NonNullable<Page['layout']>[number]

export type BlockOf<T extends PageBlock['blockType']> = Extract<PageBlock, { blockType: T }>

export type FlexColumn = NonNullable<BlockOf<'flexibleRow'>['columns']>[number]
export type FlexBlock = NonNullable<FlexColumn['blocks']>[number]
export type FlexBlockOf<T extends FlexBlock['blockType']> = Extract<FlexBlock, { blockType: T }>
