
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    Dna,
    Wind,
    Flame,
    Skull,
    Users
} from "lucide-react"

const navItems = [
    { name: "Light Smoker", href: "/light-smoker", icon: Wind },
    { name: "Moderate Smoker", href: "/moderate-smoker", icon: Flame },
    { name: "Heavy Smoker", href: "/heavy-smoker", icon: Skull },
    { name: "Passive Smoker", href: "/passive-smoker", icon: Users },
]

export function Navigation() {
    const pathname = usePathname()

    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container flex h-16 items-center px-4 md:px-8 max-w-7xl mx-auto">
                <div className="flex items-center gap-2 font-bold text-xl mr-8 text-primary shrink-0">
                    <Dna className="w-6 h-6" />
                    <span className="hidden sm:inline">Smoking Risk Antigravity</span>
                    <span className="sm:hidden">SRA</span>
                </div>
                <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-1">
                    {navItems.map((item) => {
                        const Icon = item.icon
                        const isActive = pathname === item.href
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-2 px-3 py-2 text-sm font-medium transition-colors rounded-md hover:bg-muted whitespace-nowrap",
                                    isActive ? "bg-muted text-foreground" : "text-muted-foreground"
                                )}
                            >
                                <Icon className="w-4 h-4" />
                                {item.name}
                            </Link>
                        )
                    })}
                </div>
            </div>
        </nav>
    )
}
