"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  Shield,
  Ticket,
  Users,
  MessageSquare,
  AlertTriangle,
  CheckCircle2,
  Zap,
  Sparkles,
  PlusCircle,
  Trash2,
  Edit,
  ChevronRight,
  MoreHorizontal,
  Rocket,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import SidebarNavigation from "@/components/sidebar-navigation"
import DashboardHeader from "@/components/dashboard-header"
import FadeIn from "@/components/animations/fade-in"
import ScaleIn from "@/components/animations/scale-in"
import StaggerContainer from "@/components/animations/stagger-container"
import StaggerItem from "@/components/animations/stagger-item"
import Pulse from "@/components/animations/pulse"
import StatCard from "@/components/stat-card"
import QuickActionCard from "@/components/quick-action-card"

export default function Dashboard() {
  const { isArabic } = useLanguage()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const router = useRouter()

  // تنفيذ الأوامر
  const handleCommandAction = (command: string, action: string) => {
    console.log(`تنفيذ ${action} للأمر: ${command}`)
    // هنا يمكنك إضافة المنطق الخاص بكل إجراء
  }

  // تنفيذ الإجراءات السريعة
  const handleQuickAction = (action: string) => {
    console.log(`تنفيذ الإجراء السريع: ${action}`)
    
    // توجيه المستخدم إلى الصفحة المناسبة بناءً على الإجراء
    switch (action) {
      case "add-command":
        router.push("/dashboard/commands/new")
        break
      case "enable-feature":
        router.push("/dashboard/features")
        break
      case "protection-settings":
        router.push("/dashboard/protection")
        break
      case "upgrade-bot":
        router.push("/dashboard/premium")
        break
      case "refresh-data":
        // يمكن إضافة منطق لتحديث البيانات هنا
        break
      default:
        break
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#0f0f13] text-white">
      {/* Header */}
      <DashboardHeader isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

      <div className="flex flex-1">
        {/* Sidebar */}
        <SidebarNavigation isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

        {/* Main Content */}
        <main className={`flex-1 transition-all duration-300 ${isCollapsed ? "mr-[4.5rem]" : "mr-64"}`}>
          <div className="container mx-auto p-6">
            <FadeIn direction="down" className="mb-8">
              <h1 className="mb-2 text-3xl font-bold">{isArabic ? `مرحباً بك، Admin!` : `Welcome, Admin!`}</h1>
              <p className="text-zinc-400">
                {isArabic
                  ? "هذه هي لوحة تحكم البوت الخاصة بك. يمكنك إدارة جميع الميزات من هنا."
                  : "This is your bot dashboard. You can manage all features from here."}
              </p>
            </FadeIn>

            {/* Server Overview */}
            <div className="mb-8">
              <div className="mb-6 flex items-center justify-between">
                <FadeIn>
                  <h2 className="text-xl font-bold">{isArabic ? "نظرة عامة على السيرفر" : "Server Overview"}</h2>
                </FadeIn>
                <ScaleIn>
                  <Pulse>
                    <Button
                      className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700"
                      onClick={() => handleQuickAction("refresh-data")}
                    >
                      <Zap className="mr-2 h-4 w-4" />
                      {isArabic ? "تحديث البيانات" : "Refresh Data"}
                    </Button>
                  </Pulse>
                </ScaleIn>
              </div>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                  title={isArabic ? "إجمالي السيرفرات" : "Total Servers"}
                  value={1248}
                  subtitle={isArabic ? "سيرفر نشط" : "Active Servers"}
                  icon={Users}
                  trend={12.5}
                  trendLabel={isArabic ? "هذا الشهر" : "this month"}
                  iconColor="text-yellow-500"
                  iconBgColor="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20"
                />
                
                <StatCard
                  title={isArabic ? "التذاكر النشطة" : "Active Tickets"}
                  value={37}
                  subtitle={isArabic ? "تذكرة نشطة" : "Active Tickets"}
                  icon={Ticket}
                  trend={-4.3}
                  trendLabel={isArabic ? "هذا الأسبوع" : "this week"}
                  iconColor="text-red-500"
                  iconBgColor="bg-gradient-to-br from-red-500/20 to-red-600/20"
                />
                
                <StatCard
                  title={isArabic ? "الأوامر المنفذة" : "Commands Executed"}
                  value={24589}
                  subtitle={isArabic ? "أمر منفذ" : "Commands"}
                  icon={MessageSquare}
                  trend={18.2}
                  trendLabel={isArabic ? "هذا الشهر" : "this month"}
                  iconColor="text-green-500"
                  iconBgColor="bg-gradient-to-br from-green-500/20 to-green-600/20"
                />
                
                <StatCard
                  title={isArabic ? "المستخدمين النشطين" : "Active Users"}
                  value={8392}
                  subtitle={isArabic ? "مستخدم نشط" : "Active Users"}
                  icon={Users}
                  trend={7.4}
                  trendLabel={isArabic ? "هذا الشهر" : "this month"}
                  iconColor="text-blue-500"
                  iconBgColor="bg-gradient-to-br from-blue-500/20 to-blue-600/20"
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mb-8">
              <FadeIn className="mb-6">
                <h2 className="text-xl font-bold">{isArabic ? "إجراءات سريعة" : "Quick Actions"}</h2>
              </FadeIn>
              
              <StaggerContainer className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StaggerItem>
                  <QuickActionCard
                    icon={PlusCircle}
                    title={isArabic ? "إضافة أمر جديد" : "Add New Command"}
                    description={isArabic ? "قم بإنشاء أمر مخصص" : "Create a custom command"}
                    onClick={() => handleQuickAction("add-command")}
                    iconColor="text-yellow-500"
                    iconBgColor="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20"
                  />
                </StaggerItem>
                
                <StaggerItem>
                  <QuickActionCard
                    icon={Sparkles}
                    title={isArabic ? "تفعيل ميزة" : "Enable Feature"}
                    description={isArabic ? "تفعيل ميزات جديدة" : "Enable new features"}
                    onClick={() => handleQuickAction("enable-feature")}
                    iconColor="text-purple-500"
                    iconBgColor="bg-gradient-to-br from-purple-500/20 to-purple-600/20"
                  />
                </StaggerItem>
                
                <StaggerItem>
                  <QuickActionCard
                    icon={Shield}
                    title={isArabic ? "إعدادات الحماية" : "Protection Settings"}
                    description={isArabic ? "تخصيص حماية السيرفر" : "Customize server protection"}
                    onClick={() => handleQuickAction("protection-settings")}
                    iconColor="text-blue-500"
                    iconBgColor="bg-gradient-to-br from-blue-500/20 to-blue-600/20"
                  />
                </StaggerItem>
                
                <StaggerItem>
                  <QuickActionCard
                    icon={Rocket}
                    title={isArabic ? "ترقية البوت" : "Upgrade Bot"}
                    description={isArabic ? "الحصول على ميزات متقدمة" : "Get advanced features"}
                    onClick={() => handleQuickAction("upgrade-bot")}
                    iconColor="text-green-500"
                    iconBgColor="bg-gradient-to-br from-green-500/20 to-green-600/20"
                  />
                </StaggerItem>
              </StaggerContainer>
            </div>

            {/* Bot Commands */}
            <FadeIn direction="up" delay={0.3} className="mb-8">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold">{isArabic ? "أوامر البوت" : "Bot Commands"}</h2>
                <Button
                  variant="outline"
                  className="border-[#1e1e26] bg-[#1e1e26] hover:bg-[#27272f] hover:text-yellow-500"
                  onClick={() => handleQuickAction("add-command")}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  {isArabic ? "إضافة أمر جديد" : "Add New Command"}
                </Button>
              </div>

              <Card className="border-[#1e1e26] bg-[#17171f]">
                <CardHeader className="border-b border-[#1e1e26] pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle>{isArabic ? "الأوامر النشطة" : "Active Commands"}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Input
                        type="text"
                        placeholder={isArabic ? "بحث عن أمر..." : "Search command..."}
                        className="h-9 w-[180px] rounded-md border-[#1e1e26] bg-[#0f0f13] text-sm"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-9 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <StaggerContainer className="divide-y divide-[#1e1e26]">
                    <StaggerItem direction="right">
                      <div className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e1e26] font-mono text-sm font-bold text-yellow-500">
                            !play
                          </div>
                          <div>
                            <h4 className="font-medium">{isArabic ? "تشغيل موسيقى" : "Play Music"}</h4>
                            <p className="text-xs text-zinc-400">
                              {isArabic ? "يقوم بتشغيل الموسيقى في القناة الصوتية" : "Plays music in the voice channel"}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black">85%</Badge>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                            onClick={() => handleCommandAction("play", "edit")}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-zinc-400 hover:bg-red-500/20 hover:text-red-500"
                            onClick={() => handleCommandAction("play", "delete")}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </StaggerItem>

                    <StaggerItem direction="right">
                      <div className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e1e26] font-mono text-sm font-bold text-yellow-500">
                            !ticket
                          </div>
                          <div>
                            <h4 className="font-medium">{isArabic ? "إنشاء تذكرة" : "Create Ticket"}</h4>
                            <p className="text-xs text-zinc-400">
                              {isArabic ? "يقوم بإنشاء تذكرة دعم جديدة" : "Creates a new support ticket"}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black">65%</Badge>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                            onClick={() => handleCommandAction("ticket", "edit")}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-zinc-400 hover:bg-red-500/20 hover:text-red-500"
                            onClick={() => handleCommandAction("ticket", "delete")}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </StaggerItem>

                    <StaggerItem direction="right">
                      <div className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e1e26] font-mono text-sm font-bold text-yellow-500">
                            !ban
                          </div>
                          <div>
                            <h4 className="font-medium">{isArabic ? "حظر مستخدم" : "Ban User"}</h4>
                            <p className="text-xs text-zinc-400">
                              {isArabic ? "يقوم بحظر مستخدم من السيرفر" : "Bans a user from the server"}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black">42%</Badge>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                            onClick={() => handleCommandAction("ban", "edit")}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-zinc-400 hover:bg-red-500/20 hover:text-red-500"
                            onClick={() => handleCommandAction("ban", "delete")}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </StaggerItem>

                    <StaggerItem direction="right">
                      <div className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e1e26] font-mono text-sm font-bold text-yellow-500">
                            !help
                          </div>
                          <div>
                            <h4 className="font-medium">{isArabic ? "عرض المساعدة" : "Show Help"}</h4>
                            <p className="text-xs text-zinc-400">
                              {isArabic ? "يعرض قائمة بجميع الأوامر المتاحة" : "Shows a list of all available commands"}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black">38%</Badge>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                            onClick={() => handleCommandAction("help", "edit")}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-zinc-400 hover:bg-red-500/20 hover:text-red-500"
                            onClick={() => handleCommandAction("help", "delete")}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </StaggerItem>
                  </StaggerContainer>
                </CardContent>
              </Card>
            </FadeIn>

            {/* Recent Activity & Tickets */}
            <div className="grid gap-8 md:grid-cols-2">
              {/* Recent Activity */}
              <FadeIn direction="left" delay={0.4}>
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-xl font-bold">{isArabic ? "النشاط الأخير" : "Recent Activity"}</h2>
                  <Button
                    variant="ghost"
                    className="text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                    onClick={() => router.push("/dashboard/activity")}
                  >
                    {isArabic ? "عرض الكل" : "View All"}
                    <ChevronRight className="mr-2 h-4 w-4" />
                  </Button>
                </div>

                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardContent className="p-0">
                    <StaggerContainer className="divide-y divide-[#1e1e26]">
                      <StaggerItem>
                        <div className="flex items-center gap-4 p-4">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 text-green-500">
                            <CheckCircle2 className="h-5 w-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h4 className="truncate font-medium">
                                {isArabic ? "تم تنفيذ أمر !play" : "Command !play executed"}
                              </h4>
                              <span className="text-xs text-zinc-400">{isArabic ? "منذ 2 دقيقة" : "2 mins ago"}</span>
                            </div>
                            <p className="truncate text-xs text-zinc-400">
                              {isArabic ? "بواسطة: Ahmed#1234" : "By: Ahmed#1234"}
                            </p>
                          </div>
                        </div>
                      </StaggerItem>

                      <StaggerItem>
                        <div className="flex items-center gap-4 p-4">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 text-yellow-500">
                            <Ticket className="h-5 w-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h4 className="truncate font-medium">
                                {isArabic ? "تم إنشاء تذكرة جديدة" : "New ticket created"}
                              </h4>
                              <span className="text-xs text-zinc-400">{isArabic ? "منذ 15 دقيقة" : "15 mins ago"}</span>
                            </div>
                            <p className="truncate text-xs text-zinc-400">
                              {isArabic ? "بواسطة: Sara#5678" : "By: Sara#5678"}
                            </p>
                          </div>
                        </div>
                      </StaggerItem>

                      <StaggerItem>
                        <div className="flex items-center gap-4 p-4">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-500/20 to-red-600/20 text-red-500">
                            <AlertTriangle className="h-5 w-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h4 className="truncate font-medium">{isArabic ? "تم حظر مستخدم" : "User banned"}</h4>
                              <span className="text-xs text-zinc-400">{isArabic ? "منذ 30 دقيقة" : "30 mins ago"}</span>
                            </div>
                            <p className="truncate text-xs text-zinc-400">
                              {isArabic ? "بواسطة: Admin#0000" : "By: Admin#0000"}
                            </p>
                          </div>
                        </div>
                      </StaggerItem>

                      <StaggerItem>
                        <div className="flex items-center gap-4 p-4">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/20 to-blue-600/20 text-blue-500">
                            <Users className="h-5 w-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h4 className="truncate font-medium">
                                {isArabic ? "انضمام عضو جديد" : "New member joined"}
                              </h4>
                              <span className="text-xs text-zinc-400">{isArabic ? "منذ ساعة" : "1 hour ago"}</span>
                            </div>
                            <p className="truncate text-xs text-zinc-400">
                              {isArabic ? "Khalid#9012 انضم إلى السيرفر" : "Khalid#9012 joined the server"}
                            </p>
                          </div>
                        </div>
                      </StaggerItem>
                    </StaggerContainer>
                  </CardContent>
                </Card>
              </FadeIn>

              {/* Active Tickets */}
              <FadeIn direction="right" delay={0.4}>
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-xl font-bold">{isArabic ? "التذاكر النشطة" : "Active Tickets"}</h2>
                  <Button
                    variant="ghost"
                    className="text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                    onClick={() => router.push("/dashboard/tickets")}
                  >
                    {isArabic ? "عرض الكل" : "View All"}
                    <ChevronRight className="mr-2 h-4 w-4" />
                  </Button>
                </div>

                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardContent className="p-0">
                    <StaggerContainer className="divide-y divide-[#1e1e26]">
                      <StaggerItem>
                        <div className="flex items-center justify-between p-4">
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
                            <Button
                              variant="ghost"
                              \
