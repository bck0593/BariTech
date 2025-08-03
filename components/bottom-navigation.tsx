"use client"

import { useRouter, usePathname } from "next/navigation"
import { Calendar, QrCode, Camera, Heart } from "lucide-react"

export function BottomNavigation() {
  const router = useRouter()
  const pathname = usePathname()

  const navItems = [
    { path: "/", icon: "🏠", label: "ホーム" },
    { path: "/booking", icon: Calendar, label: "予約" },
    { path: "/checkin", icon: QrCode, label: "チェックイン" },
    { path: "/diary", icon: Camera, label: "記録" },
    { path: "/events", icon: Heart, label: "イベント" },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
      <div className="max-w-md mx-auto px-4 py-2">
        <div className="flex justify-around">
          {navItems.map((item) => {
            const isActive = pathname === item.path
            const IconComponent = typeof item.icon === "string" ? null : item.icon

            return (
              <button
                key={item.path}
                onClick={() => router.push(item.path)}
                className={`flex flex-col items-center py-2 px-3 ${isActive ? "text-green-600" : "text-gray-400"}`}
              >
                {typeof item.icon === "string" ? (
                  <div
                    className={`w-5 h-5 mb-1 ${isActive ? "bg-green-100 rounded-full flex items-center justify-center" : ""}`}
                  >
                    {item.icon}
                  </div>
                ) : IconComponent ? (
                  <IconComponent className="w-5 h-5 mb-1" />
                ) : null}
                <span className={`text-xs ${isActive ? "font-medium" : ""}`}>{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
