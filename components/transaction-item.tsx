interface TransactionItemProps {
  icon: string
  title: string
  subtitle: string
  category: string
  amount: string
  type: "income" | "expense"
}

export function TransactionItem({ icon, title, subtitle, category, amount, type }: TransactionItemProps) {
  return (
    <div className="flex items-center space-x-4 p-4 bg-app-card rounded-2xl shadow-sm">
      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-turquoise-foreground text-xl">
        {icon}
      </div>

      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <h4 className="font-semibold text-app-foreground">{title}</h4>
          <span className={`font-bold ${type === "income" ? "text-primary" : "text-app-foreground"}`}>{amount}</span>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{subtitle}</p>
          <span className="text-sm text-muted-foreground">{category}</span>
        </div>
      </div>
    </div>
  )
}
