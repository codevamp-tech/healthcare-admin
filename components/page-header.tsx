import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface PageHeaderProps {
  title: string
  description?: string
  showSearch?: boolean
}

export function PageHeader({ title, description, showSearch = false }: PageHeaderProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">{title}</h1>
          {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        </div>
        {showSearch && (
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="search" placeholder="Search patients, diagnoses, reports..." className="pl-10" />
          </div>
        )}
      </div>
    </div>
  )
}
