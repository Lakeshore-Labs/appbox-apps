import type { ReactNode } from 'react'
import { ImageIcon } from 'lucide-react'
import { app, TopNav } from '@appbox/platform-web'
import { pages } from '@/gen/kinds.gen'

export const Layout = ({ children }: { children: ReactNode }) => (
  <TopNav nav={[{ pages: [{ ...pages.Index, title: app.title, icon: ImageIcon }] }]}>{children}</TopNav>
)
