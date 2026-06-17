import { AdminSidebar } from '@/components/layout/AdminSidebar'
import { Breadcrumbs } from '@/components/layout/Breadcrumbs'

export function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <Breadcrumbs />
        {children}
      </main>
    </div>
  )
}
