"use client"

import type React from "react"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Heart, Users, FileText, ClipboardList, DollarSign, Package, LogOut, Home, Activity, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface DashboardLayoutProps {
  children: React.ReactNode
  title: string
}

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const { user, logout, medicalSubRole } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const getNavItems = () => {
    switch (user?.role) {
      case "Supervisor":
        return [
          { href: "/dashboard/supervisor", icon: Home, label: "Inicio" },
          { href: "/dashboard/supervisor/residentes", icon: Users, label: "Residentes" },
          { href: "/dashboard/supervisor/insumos", icon: Package, label: "Insumos" },
          { href: "/dashboard/supervisor/aportadores", icon: DollarSign, label: "Aportadores" },
          { href: "/dashboard/supervisor/marcajes", icon: Clock, label: "Marcajes" },
          { href: "/dashboard/supervisor/informes", icon: FileText, label: "Informes" },
        ]
      case "Personal Medico y Salud":
        return [
          { href: "/dashboard/medico", icon: Home, label: "Inicio" },
          { href: "/dashboard/medico/residentes", icon: Users, label: "Residentes" },
          { href: "/dashboard/medico/fichas", icon: Activity, label: "Fichas Médicas" },
          { href: "/dashboard/medico/anotaciones", icon: ClipboardList, label: "Anotaciones" },
          { href: "/dashboard/medico/marcajes", icon: Clock, label: "Mi Marcaje" },
        ]
      case "Personal De Alimentación Colectiva":
        return [
          { href: "/dashboard/alimentacion", icon: Home, label: "Inicio" },
          { href: "/dashboard/alimentacion/residentes", icon: Users, label: "Residentes" },
          { href: "/dashboard/alimentacion/anotaciones", icon: ClipboardList, label: "Anotaciones" },
          { href: "/dashboard/alimentacion/marcajes", icon: Clock, label: "Mi Marcaje" },
        ]
      case "Personal de Apoyo":
        return [
          { href: "/dashboard/apoyo", icon: Home, label: "Inicio" },
          { href: "/dashboard/apoyo/residentes", icon: Users, label: "Residentes" },
          { href: "/dashboard/apoyo/anotaciones", icon: ClipboardList, label: "Anotaciones" },
          { href: "/dashboard/apoyo/marcajes", icon: Clock, label: "Mi Marcaje" },
        ]
      case "Aportador":
        return [
          { href: "/dashboard/aportador", icon: Home, label: "Inicio" },
          { href: "/dashboard/aportador/mis-aportes", icon: DollarSign, label: "Mis Aportes" },
          { href: "/dashboard/aportador/mandato", icon: FileText, label: "Mi Mandato" },
        ]
      default:
        return []
    }
  }

  const navItems = getNavItems()

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Heart className="h-7 w-7 text-primary" fill="currentColor" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary tracking-tight">Fundación Apoyo</h1>
              <p className="text-xs text-muted-foreground font-medium">{user?.role}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-foreground">{user?.name}</p>
              {user?.role === "Personal Medico y Salud" && medicalSubRole && (
                <Badge
                  variant="secondary"
                  className="text-xs mt-1 bg-gradient-to-r from-teal-500 to-blue-500 text-white border-none"
                >
                  {medicalSubRole}
                </Badge>
              )}
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout} className="gap-2 bg-transparent">
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Salir</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 lg:px-8 py-8 flex gap-8">
        <aside className="w-64 hidden lg:block">
          <div className="sticky top-24">
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium hover:bg-primary/5 hover:text-primary transition-all duration-200 group"
                >
                  <item.icon className="h-5 w-5 text-primary/70 group-hover:text-primary transition-colors" />
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground tracking-tight">{title}</h2>
            <div className="h-1 w-20 bg-primary/30 rounded-full mt-3" />
          </div>
          {children}
        </main>
      </div>
    </div>
  )
}
