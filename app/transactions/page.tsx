"use client"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Bell, Calendar } from "lucide-react"
import { TransactionItem } from "@/components/transaction-item"
import { BottomNavigation } from "@/components/bottom-navigation"

export default function TransactionsPage() {
  return (
    <div className="min-h-screen app-layout">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-6 pb-8">
        <div className="flex items-center justify-between mb-6">
          <ArrowLeft className="h-6 w-6" />
          <h1 className="text-xl font-semibold">Transações</h1>
          <Bell className="h-6 w-6" />
        </div>

        {/* Balance Card */}
        <Card className="bg-white/10 backdrop-blur border-0 p-4 rounded-2xl mb-4">
          <div className="text-center">
            <p className="text-sm opacity-90 mb-1">Saldo</p>
            <p className="text-2xl font-bold">R$7,783.00</p>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card className="bg-white/10 backdrop-blur border-0 p-4 rounded-2xl">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <div className="w-4 h-4 bg-primary rounded mr-2"></div>
              </div>
              <p className="text-sm opacity-90 mb-1">Entrada</p>
              <p className="text-lg font-bold">R$4,120.00</p>
            </div>
          </Card>

          <Card className="bg-blue-600 border-0 p-4 rounded-2xl">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <div className="w-4 h-4 bg-white rounded mr-2"></div>
              </div>
              <p className="text-sm opacity-90 mb-1">Gastos</p>
              <p className="text-lg font-bold">R$1,187.40</p>
            </div>
          </Card>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-black/20 rounded-full h-2 mt-4">
          <div className="bg-white h-2 rounded-full" style={{ width: "70%" }}></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 -mt-4">
        {/* April Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-app-foreground">Abril</h3>
            <Calendar className="h-5 w-5 text-primary" />
          </div>

          <div className="space-y-4">
            <TransactionItem
              icon="🛍️"
              title="Compras"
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

            <TransactionItem
              icon="🚌"
              title="Transporte"
              subtitle="7:30 - Abril 08"
              category="Combustível"
              amount="-R$4.13"
              type="expense"
            />
          </div>
        </div>

        {/* March Section */}
        <div>
          <h3 className="text-lg font-semibold text-app-foreground mb-4">Março</h3>

          <div className="space-y-4">
            <TransactionItem
              icon="🍽️"
              title="Comida"
              subtitle="19:30 - Março 31"
              category="Jantar"
              amount="-R$70.40"
              type="expense"
            />

            <TransactionItem
              icon="🏠"
              title="Aluguel"
              subtitle="18:39 - Março 31"
              category="Renda"
              amount="-R$674.40"
              type="expense"
            />
          </div>
        </div>
      </div>

      <BottomNavigation activeTab="transactions" />
    </div>
  )
}
