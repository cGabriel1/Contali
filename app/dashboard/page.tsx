"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Bell } from "lucide-react"
import { TransactionItem } from "@/components/transaction-item"
import { BottomNavigation } from "@/components/bottom-navigation"

export default function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("Mês")

  return (
    <div className="min-h-screen app-layout">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">16:04</span>
          </div>
          <Bell className="h-6 w-6" />
        </div>

        <div className="mb-6">
          <h1 className="text-xl font-semibold mb-4">Olá Fulano.</h1>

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
          <div className="w-full bg-black/20 rounded-full h-2 mb-6">
            <div className="bg-turquoise h-2 rounded-full" style={{ width: "60%" }}></div>
          </div>
        </div>

        {/* Economy Card */}
        <Card className="bg-turquoise/10 backdrop-blur border-0 p-4 rounded-3xl">
          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center w-16 h-16 bg-turquoise/20 rounded-full">
              <span className="text-2xl font-bold">50%</span>
            </div>
            <div className="flex-1">
              <p className="text-sm opacity-90 mb-1">Economia</p>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm">📦 Saldo passado</span>
                  <span className="font-semibold">R$12,950.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">📦 Gastos</span>
                  <span className="font-semibold">R$6,475.00</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Content */}
      <div className="p-6 -mt-4">
        {/* Period Selector */}
        <div className="flex bg-app-muted rounded-2xl p-1 mb-6">
          {["Dia", "Semana", "Mês"].map((period) => (
            <Button
              key={period}
              variant={selectedPeriod === period ? "default" : "ghost"}
              className={`flex-1 rounded-xl ${
                selectedPeriod === period
                  ? "bg-primary text-primary-foreground"
                  : "text-app-foreground hover:bg-turquoise/50"
              }`}
              onClick={() => setSelectedPeriod(period)}
            >
              {period}
            </Button>
          ))}
        </div>

        {/* Transactions */}
        <div className="space-y-4">
          <TransactionItem
            icon="💰"
            title="Salário"
            subtitle="18:27 - Abril 10"
            category="Salário"
            amount="R$8,194.50"
            type="income"
          />

          <TransactionItem
            icon="📅"
            title="Geral"
            subtitle="17:00 - Abril 30"
            category="Geral"
            amount="-R$358.00"
            type="expense"
          />

          <TransactionItem
            icon="🏠"
            title="Aluguel"
            subtitle="8:30 - Abril 15"
            category="Aluguel"
            amount="-R$1,674.40"
            type="expense"
          />
        </div>
      </div>

      <BottomNavigation activeTab="home" />
    </div>
  )
}
