"use client"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Bell, Search, Calendar } from "lucide-react"
import { TransactionItem } from "@/components/transaction-item"
import { BottomNavigation } from "@/components/bottom-navigation"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts"

const weeklyData = [
  { week: "Semana 1", value: 2 },
  { week: "Semana 2", value: 6 },
  { week: "Semana 3", value: 9 },
  { week: "Semana 4", value: 7 },
]

export default function AnalysisPage() {
  return (
    <div className="min-h-screen app-layout">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <ArrowLeft className="h-6 w-6" />
          <h1 className="text-xl font-semibold">Analise Mensal</h1>
          <Bell className="h-6 w-6" />
        </div>

        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-1 h-16 bg-white rounded-full"></div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <span className="text-sm">📦</span>
                <div>
                  <p className="text-sm opacity-90">Renda último mês</p>
                  <p className="text-lg font-bold">R$4,000.00</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-sm">🍽️</span>
                <div>
                  <p className="text-sm opacity-90">Gastos</p>
                  <p className="text-lg font-bold">-R$100.00</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 -mt-4">
        {/* Chart Card */}
        <Card className="bg-app-card border-0 rounded-3xl p-6 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-app-foreground">Gastos Abril</h3>
            <div className="flex space-x-2">
              <Search className="h-5 w-5 text-primary" />
              <Calendar className="h-5 w-5 text-primary" />
            </div>
          </div>

          <div className="h-32 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#64748b" }} />
                <YAxis hide />
                <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Transactions */}
        <div className="space-y-4">
          <TransactionItem
            icon="💰"
            title="Salário"
            subtitle="18:27 - Abril 30"
            category="Salário"
            amount="R$4,000.00"
            type="income"
          />

          <TransactionItem
            icon="🛍️"
            title="Gastos"
            subtitle="17:00 - Abril 24"
            category="Frutas"
            amount="-R$100.00"
            type="expense"
          />

          <TransactionItem
            icon="🏠"
            title="Aluguel"
            subtitle="8:30 - Abril 15"
            category="Renda"
            amount="-R$674.40"
            type="expense"
          />
        </div>
      </div>

      <BottomNavigation activeTab="analytics" />
    </div>
  )
}
