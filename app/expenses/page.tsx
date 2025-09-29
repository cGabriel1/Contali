"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Bell, Search, Calendar } from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts"

const chartData = [
  { year: "2019", value: 60 },
  { year: "2020", value: 80 },
  { year: "2021", value: 100 },
  { year: "2022", value: 55 },
  { year: "2023", value: 85 },
]

export default function ExpensesPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("Anual")

  return (
    <div className="min-h-screen app-layout">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <ArrowLeft className="h-6 w-6" />
          <h1 className="text-xl font-semibold">Gastos</h1>
          <Bell className="h-6 w-6" />
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm opacity-90">💰 Saldo</p>
            <p className="text-2xl font-bold">R$7,783.00</p>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-90">💸 Gastos</p>
            <p className="text-2xl font-bold">-R$1,187.40</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-black/20 rounded-full h-2">
          <div className="bg-white h-2 rounded-full" style={{ width: "40%" }}></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 -mt-4">
        {/* Period Selector */}
        <div className="flex bg-app-muted rounded-2xl p-1 mb-6">
          {["Diário", "Semanal", "Mensal", "Anual"].map((period) => (
            <Button
              key={period}
              variant={selectedPeriod === period ? "default" : "ghost"}
              className={`flex-1 rounded-xl text-xs ${
                selectedPeriod === period
                  ? "bg-primary text-primary-foreground"
                  : "text-app-foreground hover:bg-white/50"
              }`}
              onClick={() => setSelectedPeriod(period)}
            >
              {period}
            </Button>
          ))}
        </div>

        {/* Chart Card */}
        <Card className="bg-app-card border-0 rounded-3xl p-6 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-app-foreground">Entrada E Gastos</h3>
            <div className="flex space-x-2">
              <Search className="h-5 w-5 text-primary" />
              <Calendar className="h-5 w-5 text-primary" />
            </div>
          </div>

          <div className="h-48 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                <YAxis hide />
                <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <div className="w-4 h-4 bg-primary rounded mr-2"></div>
                <span className="text-sm text-app-foreground">Entrada</span>
              </div>
              <p className="text-xl font-bold text-app-foreground">R$430,560.00</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
                <span className="text-sm text-app-foreground">Gastos</span>
              </div>
              <p className="text-xl font-bold text-blue-600">R$320,300.00</p>
            </div>
          </div>
        </Card>

        <p className="text-app-foreground font-semibold mb-4">Meus Objetivos</p>
      </div>

      <BottomNavigation activeTab="analytics" />
    </div>
  )
}
