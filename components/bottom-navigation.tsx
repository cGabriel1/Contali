"use client"

import { Home, BarChart3, ArrowUpDown, Layers, User } from "lucide-react"
import Link from "next/link"

interface BottomNavigationProps {
  activeTab: "home" | "analytics" | "transactions" | "menu" | "profile"
}

export function BottomNavigation({ activeTab }: BottomNavigationProps) {
  const tabs = [
    { id: "home", icon: Home, href: "/dashboard", label: "Home" },
    { id: "analytics", icon: BarChart3, href: "/expenses", label: "Analytics" },
    { id: "transactions", icon: ArrowUpDown, href: "/transactions", label: "Transactions" },
    { id: "menu", icon: Layers, href: "/menu", label: "Menu" },
    { id: "profile", icon: User, href: "/profile", label: "Profile" },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-app-card border-t border-border">
      <div className="flex items-center justify-around py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id

          return (
            <Link
              key={tab.id}
              href={tab.href}
              className={`flex flex-col items-center justify-center p-3 rounded-2xl ${
                isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-app-foreground"
              }`}
            >
              <Icon className="h-6 w-6" />
            </Link>
          )
        })}
      </div>
    </div>
  )
}
