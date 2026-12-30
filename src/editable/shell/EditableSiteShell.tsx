import type { ReactNode } from 'react'
import { EditableNavbar } from '@/editable/shell/EditableNavbar'
import { EditableFooter } from '@/editable/shell/EditableFooter'
import { EditablePageMotion } from '@/editable/shell/EditablePageMotion'
import { editableDesignContract as dc } from '@/editable/layouts/design-contract'

export function EditableSiteShell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`editable-site-root ${dc.shell.page} relative flex min-h-screen flex-col ${className}`}>
      {/* React hoists these into <head> on every page. */}
      <link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml" />
      <link rel="alternate icon" href="/favicon.ico?v=2" sizes="48x48" />
      <link rel="apple-touch-icon" href="/apple-icon.png?v=2" />
      <EditableNavbar />
      <div id="content" className="flex flex-1 flex-col"><EditablePageMotion>{children}</EditablePageMotion></div>
      <EditableFooter />
    </div>
  )
}
