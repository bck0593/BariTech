"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft, Bell } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface PageHeaderProps {
  title: string
  subtitle?: string
  showBack?: boolean
  showProfile?: boolean
}

export function PageHeader({ title, subtitle, showBack = false, showProfile = false }: PageHeaderProps) {
  const router = useRouter()

  return (
    <header className="bg-white shadow-sm border-b border-green-100">
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {showBack && (
              <button onClick={() => router.back()}>
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
            )}
            <div>
              <h1 className="text-lg font-semibold text-gray-800">{title}</h1>
              {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
            </div>
          </div>

          {showProfile && (
            <div className="flex items-center space-x-2">
              <Bell className="w-5 h-5 text-gray-600" />
              <Avatar className="w-8 h-8">
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback className="bg-green-100 text-green-700 text-xs">田</AvatarFallback>
              </Avatar>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
