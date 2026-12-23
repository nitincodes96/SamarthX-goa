'use client'

import dynamic from 'next/dynamic'

const LucideFallback = dynamic(() => import('../../components/ui/DynamicIcon'), { ssr: false })

export default LucideFallback
