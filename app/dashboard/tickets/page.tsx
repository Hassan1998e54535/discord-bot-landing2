"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Bot,
  Search,
  Bell,
  ChevronLeft,
  AlertTriangle,
  Clock,
  CheckCircle2,
  MessageSquare,
  Plus,
  Filter,
  ArrowUpRight,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import UserAccountMenu from "@/components/user-account-menu"
import SidebarNavigation from "@/components/sidebar-navigation"

export default function TicketsPage() {
  const { isArabic } = useLanguage()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const router = useRouter()

  return (
    <div className="flex min-h-screen flex-col bg-[#0f0f13] text-white">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#1e1e26] bg-[#0f0f13]/80 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
              onClick={() => setIsCollapsed(!isCollapsed)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </Button>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 text-black">
                <Bot className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold">{isArabic ? "بوت ديسكورد" : "Discord Bot"}</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <Input
                type="text"
                placeholder={isArabic ? "بحث..." : "Search..."}
                className="w-64 rounded-full border-[#1e1e26] bg-[#1e1e26] py-2 pl-10 pr-4 text-sm placeholder:text-zinc-500 focus:border-yellow-500 focus:ring-yellow-500"
              />
            </div>
            <Button variant="ghost" size="icon" className="relative text-zinc-400 hover:bg-[#1e1e26] hover:text-white">
              <Bell className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-yellow-500 text-xs font-bold text-black">
                3
              </span>
            </Button>
            <UserAccountMenu />
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <SidebarNavigation isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

        {/* Main Content */}
        <main className={`flex-1 transition-all duration-300 ${isCollapsed ? "mr-[70px]" : "mr-64"}`}>
          <div className="container mx-auto p-6">
            <div className="mb-8">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                  onClick={() => router.back()}
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <h1 className="text-3xl font-bold">{isArabic ? "نظام التذاكر" : "Ticket System"}</h1>
              </div>
              <p className="mt-2 text-zinc-400">
                {isArabic ? "إدارة تذاكر الدعم الفني وطلبات المستخدمين." : "Manage support tickets and user requests."}
              </p>
            </div>

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                  <Plus className="mr-2 h-4 w-4" />
                  {isArabic ? "إنشاء تذكرة" : "Create Ticket"}
                </Button>
                <Button variant="outline" className="border-[#1e1e26] hover:border-yellow-500 hover:text-yellow-500">
                  <Filter className="mr-2 h-4 w-4" />
                  {isArabic ? "تصفية" : "Filter"}
                </Button>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  type="text"
                  placeholder={isArabic ? "بحث في التذاكر..." : "Search tickets..."}
                  className="w-64 rounded-md border-[#1e1e26] bg-[#0f0f13] py-2 pl-10 pr-4 text-sm placeholder:text-zinc-500 focus:border-yellow-500 focus:ring-yellow-500"
                />
              </div>
            </div>

            <Tabs defaultValue="all" className="space-y-6">
              <TabsList className="bg-[#17171f] p-1">
                <TabsTrigger value="all" className="data-[state=active]:bg-[#1e1e26]">
                  {isArabic ? "جميع التذاكر" : "All Tickets"}
                </TabsTrigger>
                <TabsTrigger value="open" className="data-[state=active]:bg-[#1e1e26]">
                  {isArabic ? "مفتوحة" : "Open"}
                </TabsTrigger>
                <TabsTrigger value="pending" className="data-[state=active]:bg-[#1e1e26]">
                  {isArabic ? "قيد الانتظار" : "Pending"}
                </TabsTrigger>
                <TabsTrigger value="closed" className="data-[state=active]:bg-[#1e1e26]">
                  {isArabic ? "مغلقة" : "Closed"}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader className="pb-2">
                    <CardTitle>{isArabic ? "التذاكر النشطة" : "Active Tickets"}</CardTitle>
                    <CardDescription>
                      {isArabic ? "جميع التذاكر المفتوحة وقيد الانتظار." : "All open and pending tickets."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-4 transition-colors hover:bg-[#13131a]">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-red-500/20 to-red-600/20 text-red-500">
                              <AlertTriangle className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium">{isArabic ? "مشكلة في الموسيقى" : "Music Issue"}</h4>
                              <p className="text-xs text-zinc-400">
                                {isArabic ? "فتح بواسطة: Ahmed#1234" : "Opened by: Ahmed#1234"}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="destructive">{isArabic ? "عالي" : "High"}</Badge>
                            <Badge variant="outline" className="text-zinc-400">
                              {isArabic ? "منذ 2 ساعة" : "2 hours ago"}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                              onClick={() => router.push("/dashboard/tickets/1")}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "البوت لا يشغل الموسيقى في القناة الصوتية. يظهر خطأ عند استخدام أمر !play."
                            : "Bot is not playing music in voice channel. Shows error when using !play command."}
                        </p>
                      </div>

                      <div className="rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-4 transition-colors hover:bg-[#13131a]">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 text-yellow-500">
                              <Clock className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium">{isArabic ? "خطأ في الإعدادات" : "Settings Error"}</h4>
                              <p className="text-xs text-zinc-400">
                                {isArabic ? "فتح بواسطة: Sara#5678" : "Opened by: Sara#5678"}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-yellow-500 text-black">{isArabic ? "متوسط" : "Medium"}</Badge>
                            <Badge variant="outline" className="text-zinc-400">
                              {isArabic ? "منذ 5 ساعات" : "5 hours ago"}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                              onClick={() => router.push("/dashboard/tickets/2")}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "لا يمكن حفظ إعدادات الترحيب المخصصة. تظهر رسالة خطأ عند محاولة الحفظ."
                            : "Cannot save custom welcome settings. Error message appears when trying to save."}
                        </p>
                      </div>

                      <div className="rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-4 transition-colors hover:bg-[#13131a]">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 text-green-500">
                              <CheckCircle2 className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium">{isArabic ? "طلب ميزة جديدة" : "New Feature Request"}</h4>
                              <p className="text-xs text-zinc-400">
                                {isArabic ? "فتح بواسطة: Khalid#9012" : "Opened by: Khalid#9012"}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-green-500 text-black">{isArabic ? "منخفض" : "Low"}</Badge>
                            <Badge variant="outline" className="text-zinc-400">
                              {isArabic ? "منذ يوم" : "1 day ago"}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                              onClick={() => router.push("/dashboard/tickets/3")}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "طلب إضافة نظام مسابقات للبوت مع إمكانية تخصيص الأسئلة والجوائز."
                            : "Request to add a quiz system to the bot with customizable questions and prizes."}
                        </p>
                      </div>

                      <div className="rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-4 transition-colors hover:bg-[#13131a]">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/20 to-blue-600/20 text-blue-500">
                              <MessageSquare className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium">{isArabic ? "سؤال عن الأوامر" : "Commands Question"}</h4>
                              <p className="text-xs text-zinc-400">
                                {isArabic ? "فتح بواسطة: Layla#4567" : "Opened by: Layla#4567"}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-blue-500 text-black">{isArabic ? "استفسار" : "Inquiry"}</Badge>
                            <Badge variant="outline" className="text-zinc-400">
                              {isArabic ? "منذ 3 أيام" : "3 days ago"}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                              onClick={() => router.push("/dashboard/tickets/4")}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "استفسار حول كيفية إنشاء أوامر مخصصة وإضافتها للبوت."
                            : "Inquiry about how to create custom commands and add them to the bot."}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex justify-center">
                      <Button
                        variant="outline"
                        className="border-[#1e1e26] hover:border-yellow-500 hover:text-yellow-500"
                      >
                        {isArabic ? "تحميل المزيد" : "Load More"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="open" className="space-y-4">
                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader className="pb-2">
                    <CardTitle>{isArabic ? "التذاكر المفتوحة" : "Open Tickets"}</CardTitle>
                    <CardDescription>
                      {isArabic
                        ? "التذاكر التي تم فتحها ولم يتم الرد عليها بعد."
                        : "Tickets that have been opened and not yet responded to."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-4 transition-colors hover:bg-[#13131a]">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-red-500/20 to-red-600/20 text-red-500">
                              <AlertTriangle className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium">{isArabic ? "مشكلة في الموسيقى" : "Music Issue"}</h4>
                              <p className="text-xs text-zinc-400">
                                {isArabic ? "فتح بواسطة: Ahmed#1234" : "Opened by: Ahmed#1234"}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="destructive">{isArabic ? "عالي" : "High"}</Badge>
                            <Badge variant="outline" className="text-zinc-400">
                              {isArabic ? "منذ 2 ساعة" : "2 hours ago"}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                              onClick={() => router.push("/dashboard/tickets/1")}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "البوت لا يشغل الموسيقى في القناة الصوتية. يظهر خطأ عند استخدام أمر !play."
                            : "Bot is not playing music in voice channel. Shows error when using !play command."}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="pending" className="space-y-4">
                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader className="pb-2">
                    <CardTitle>{isArabic ? "التذاكر قيد الانتظار" : "Pending Tickets"}</CardTitle>
                    <CardDescription>
                      {isArabic
                        ? "التذاكر التي تم الرد عليها وتنتظر رد المستخدم."
                        : "Tickets that have been responded to and are waiting for user reply."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-4 transition-colors hover:bg-[#13131a]">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 text-yellow-500">
                              <Clock className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium">{isArabic ? "خطأ في الإعدادات" : "Settings Error"}</h4>
                              <p className="text-xs text-zinc-400">
                                {isArabic ? "فتح بواسطة: Sara#5678" : "Opened by: Sara#5678"}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-yellow-500 text-black">{isArabic ? "متوسط" : "Medium"}</Badge>
                            <Badge variant="outline" className="text-zinc-400">
                              {isArabic ? "منذ 5 ساعات" : "5 hours ago"}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                              onClick={() => router.push("/dashboard/tickets/2")}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "لا يمكن حفظ إعدادات الترحيب المخصصة. تظهر رسالة خطأ عند محاولة الحفظ."
                            : "Cannot save custom welcome settings. Error message appears when trying to save."}
                        </p>
                      </div>

                      <div className="rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-4 transition-colors hover:bg-[#13131a]">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 text-green-500">
                              <CheckCircle2 className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium">{isArabic ? "طلب ميزة جديدة" : "New Feature Request"}</h4>
                              <p className="text-xs text-zinc-400">
                                {isArabic ? "فتح بواسطة: Khalid#9012" : "Opened by: Khalid#9012"}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-green-500 text-black">{isArabic ? "منخفض" : "Low"}</Badge>
                            <Badge variant="outline" className="text-zinc-400">
                              {isArabic ? "منذ يوم" : "1 day ago"}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                              onClick={() => router.push("/dashboard/tickets/3")}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "طلب إضافة نظام مسابقات للبوت مع إمكانية تخصيص الأسئلة والجوائز."
                            : "Request to add a quiz system to the bot with customizable questions and prizes."}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="closed" className="space-y-4">
                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader className="pb-2">
                    <CardTitle>{isArabic ? "التذاكر المغلقة" : "Closed Tickets"}</CardTitle>
                    <CardDescription>
                      {isArabic ? "التذاكر التي تم حلها وإغلاقها." : "Tickets that have been resolved and closed."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-4 transition-colors hover:bg-[#13131a]">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/20 to-blue-600/20 text-blue-500">
                              <MessageSquare className="h-5 w-5" />
                            </div>
                            <div>
                              <h4 className="font-medium">{isArabic ? "سؤال عن الأوامر" : "Commands Question"}</h4>
                              <p className="text-xs text-zinc-400">
                                {isArabic ? "فتح بواسطة: Layla#4567" : "Opened by: Layla#4567"}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className="bg-blue-500 text-black">{isArabic ? "استفسار" : "Inquiry"}</Badge>
                            <Badge variant="outline" className="text-zinc-400">
                              {isArabic ? "منذ 3 أيام" : "3 days ago"}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                              onClick={() => router.push("/dashboard/tickets/4")}
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "استفسار حول كيفية إنشاء أوامر مخصصة وإضافتها للبوت."
                            : "Inquiry about how to create custom commands and add them to the bot."}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
