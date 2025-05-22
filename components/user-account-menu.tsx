"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronDown, User, Settings, LogOut, CreditCard, HelpCircle } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function UserAccountMenu() {
  const { isArabic } = useLanguage()
  const router = useRouter()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = () => {
    // في الواقع، هنا ستقوم بتنفيذ عملية تسجيل الخروج
    // مثل مسح الـ token أو الـ session
    console.log("تسجيل الخروج...")
    router.push("/")
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 flex items-center gap-2 px-2">
          <Avatar className="h-8 w-8 overflow-hidden rounded-full bg-gradient-to-br from-purple-400 to-purple-600">
            <AvatarImage src="/placeholder.svg?height=32&width=32" alt="صورة المستخدم" />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
          <div className="hidden items-center gap-1 md:flex">
            <span className="text-sm font-medium">Admin</span>
            <ChevronDown className="h-4 w-4 text-zinc-500" />
          </div>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">Admin</p>
            <p className="text-xs leading-none text-muted-foreground">admin@example.com</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={() => router.push("/dashboard/profile")}>
            <User className="mr-2 h-4 w-4" />
            <span>{isArabic ? "الملف الشخصي" : "Profile"}</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push("/dashboard/settings")}>
            <Settings className="mr-2 h-4 w-4" />
            <span>{isArabic ? "الإعدادات" : "Settings"}</span>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => router.push("/dashboard/billing")}>
            <CreditCard className="mr-2 h-4 w-4" />
            <span>{isArabic ? "الفواتير" : "Billing"}</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push("/support")}>
          <HelpCircle className="mr-2 h-4 w-4" />
          <span>{isArabic ? "المساعدة والدعم" : "Help & Support"}</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>{isArabic ? "تسجيل الخروج" : "Log out"}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
