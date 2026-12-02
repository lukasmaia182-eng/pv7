import type { Metadata } from 'next'
import { AccessPortal } from '@/components/cardapio/AccessPortal'

export const metadata: Metadata = {
  title: 'Seu acesso | Cardápio Visual Barras Premium',
  description: 'Seu espaço de consulta para criar barras de chocolate premium.',
  keywords: [],
  robots: { index: false, follow: false },
  alternates: { canonical: null },
  openGraph: {
    title: 'Seu acesso | Cardápio Visual Barras Premium',
    description: 'Um mundo de possibilidades em chocolate.',
  },
}

export default function Home() {
  return <AccessPortal />
}
