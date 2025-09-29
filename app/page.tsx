"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Eye, EyeOff, TrendingUp } from "lucide-react"

export default function HomePage() {
  const [showLogin, setShowLogin] = useState(false)

  if (showLogin) {
    return <LoginScreen onBack={() => setShowLogin(false)} />
  }

  return (
    <div className="min-h-screen auth-layout flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-8">
        {/* Logo */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center">
            <TrendingUp className="h-12 w-12 text-primary" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-primary">Contali</h1>
            <p className="text-muted-foreground mt-2">Seu contador digital</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-4">
          <Button
            onClick={() => setShowLogin(true)}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-2xl"
          >
            Log In
          </Button>

          <Button
            variant="secondary"
            className="w-full bg-muted hover:bg-muted/80 text-foreground font-semibold py-3 rounded-2xl"
          >
            Cadastro
          </Button>

          <p className="text-center text-sm text-muted-foreground mt-4">Esqueceu a senha?</p>
        </div>
      </div>
    </div>
  )
}

function LoginScreen({ onBack }: { onBack: () => void }) {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleLogin = () => {
    // Simple validation - in a real app you'd validate credentials
    if (email && password) {
      router.push("/dashboard")
    }
  }

  return (
    <div className="min-h-screen auth-layout flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-8">Bem-Vindo(A)</h1>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Email</label>
            <Input
              type="email"
              placeholder="example@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-muted border-0 rounded-2xl py-3 px-4 text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Senha</label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-muted border-0 rounded-2xl py-3 px-4 pr-12 text-foreground placeholder:text-muted-foreground"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <Button
            onClick={handleLogin}
            disabled={!email || !password}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-2xl mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Log In
          </Button>

          <div className="text-center space-y-4">
            <p className="text-sm text-muted-foreground">Esqueceu a senha?</p>

            <Button
              variant="secondary"
              onClick={onBack}
              className="w-full bg-muted hover:bg-muted/80 text-foreground font-semibold py-3 rounded-2xl"
            >
              Cadastro
            </Button>

            <p className="text-sm text-muted-foreground">Acesso Digital</p>
          </div>
        </div>
      </div>
    </div>
  )
}
