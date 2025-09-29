"use client"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Bell, User, Shield, Settings, HelpCircle, LogOut } from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"
import { useRouter } from "next/navigation"

export default function ProfilePage() {
  const router = useRouter()

  const handleLogout = () => {
    router.push("/")
  }

  return (
    <div className="min-h-screen app-layout">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <ArrowLeft className="h-6 w-6" />
          <h1 className="text-xl font-semibold">Perfil</h1>
          <Bell className="h-6 w-6" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 -mt-4">
        <Card className="bg-app-card border-0 rounded-3xl p-6 shadow-sm">
          {/* Profile Info */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center">
                <User className="h-10 w-10 text-turquoise-foreground" />
              </div>
            </div>
            <h2 className="text-xl font-bold text-app-foreground mb-1">Fulano</h2>
            <p className="text-sm text-muted-foreground">ID: 25030024</p>
          </div>

          {/* Menu Items */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 hover:bg-app-muted rounded-2xl cursor-pointer">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-turquoise-foreground" />
              </div>
              <span className="text-app-foreground font-medium">Editar Perfil</span>
            </div>

            <div className="flex items-center space-x-4 p-4 hover:bg-app-muted rounded-2xl cursor-pointer">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <Shield className="h-6 w-6 text-turquoise-foreground" />
              </div>
              <span className="text-app-foreground font-medium">Segurança</span>
            </div>

            <div className="flex items-center space-x-4 p-4 hover:bg-app-muted rounded-2xl cursor-pointer">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <Settings className="h-6 w-6 text-turquoise-foreground" />
              </div>
              <span className="text-app-foreground font-medium">Configurações</span>
            </div>

            <div className="flex items-center space-x-4 p-4 hover:bg-app-muted rounded-2xl cursor-pointer">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <HelpCircle className="h-6 w-6 text-turquoise-foreground" />
              </div>
              <span className="text-app-foreground font-medium">Ajuda</span>
            </div>

            <div
              className="flex items-center space-x-4 p-4 hover:bg-app-muted rounded-2xl cursor-pointer"
              onClick={handleLogout}
            >
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <LogOut className="h-6 w-6 text-turquoise-foreground" />
              </div>
              <span className="text-app-foreground font-medium">Sair</span>
            </div>
          </div>
        </Card>
      </div>

      <BottomNavigation activeTab="profile" />
    </div>
  )
}
