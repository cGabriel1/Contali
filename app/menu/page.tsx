"use client"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Bell, Camera, Upload, HandCoins, FileText, Plus } from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"

export default function MenuPage() {
  return (
    <div className="min-h-screen app-layout">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <ArrowLeft className="h-6 w-6" />
          <h1 className="text-xl font-semibold">Menu</h1>
          <Bell className="h-6 w-6" />
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm opacity-90">💰 Saldo</p>
            <p className="text-2xl font-bold">R$7,783.00</p>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-90">💸 Gastos</p>
            <p className="text-2xl font-bold">-R$6,475.00</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-black/20 rounded-full h-2">
          <div className="bg-turquoise h-2 rounded-full" style={{ width: "60%" }}></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 -mt-4">
        <Card className="bg-app-card border-0 rounded-3xl p-6 shadow-sm">
          <div className="grid grid-cols-3 gap-6 mb-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center mb-3 mx-auto">
                <Camera className="h-8 w-8 text-turquoise-foreground" />
              </div>
              <p className="text-sm font-medium text-app-foreground">Scanner</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-400 rounded-3xl flex items-center justify-center mb-3 mx-auto">
                <Upload className="h-8 w-8 text-turquoise-foreground" />
              </div>
              <p className="text-sm font-medium text-app-foreground">Upload</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-300 rounded-3xl flex items-center justify-center mb-3 mx-auto">
                <HandCoins className="h-8 w-8 text-turquoise-foreground" />
              </div>
              <p className="text-sm font-medium text-app-foreground">Open Finance</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-400 rounded-3xl flex items-center justify-center mb-3 mx-auto">
                <FileText className="h-8 w-8 text-turquoise-foreground" />
              </div>
              <p className="text-sm font-medium text-app-foreground">Relatórios</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-300 rounded-3xl flex items-center justify-center mb-3 mx-auto">
                <Plus className="h-8 w-8 text-turquoise-foreground" />
              </div>
              <p className="text-sm font-medium text-app-foreground">Lançamento Manual</p>
            </div>
          </div>
        </Card>
      </div>

      <BottomNavigation activeTab="menu" />
    </div>
  )
}
