"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Bot,
  Shield,
  AlertTriangle,
  Search,
  Bell,
  ChevronLeft,
  UserX,
  MessageSquare,
  FileWarning,
  Save,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import UserAccountMenu from "@/components/user-account-menu"
import SidebarNavigation from "@/components/sidebar-navigation"

export default function ProtectionPage() {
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
                <h1 className="text-3xl font-bold">{isArabic ? "نظام الحماية" : "Protection System"}</h1>
              </div>
              <p className="mt-2 text-zinc-400">
                {isArabic
                  ? "قم بإعداد وتخصيص نظام الحماية لسيرفر الديسكورد الخاص بك."
                  : "Configure and customize the protection system for your Discord server."}
              </p>
            </div>

            <Tabs defaultValue="general" className="space-y-6">
              <TabsList className="bg-[#17171f] p-1">
                <TabsTrigger value="general" className="data-[state=active]:bg-[#1e1e26]">
                  {isArabic ? "الإعدادات العامة" : "General Settings"}
                </TabsTrigger>
                <TabsTrigger value="anti-spam" className="data-[state=active]:bg-[#1e1e26]">
                  {isArabic ? "مكافحة السبام" : "Anti-Spam"}
                </TabsTrigger>
                <TabsTrigger value="anti-raid" className="data-[state=active]:bg-[#1e1e26]">
                  {isArabic ? "مكافحة الهجمات" : "Anti-Raid"}
                </TabsTrigger>
                <TabsTrigger value="logs" className="data-[state=active]:bg-[#1e1e26]">
                  {isArabic ? "السجلات" : "Logs"}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="general" className="space-y-6">
                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader>
                    <CardTitle>{isArabic ? "الحماية الأساسية" : "Basic Protection"}</CardTitle>
                    <CardDescription>
                      {isArabic
                        ? "قم بتفعيل أو تعطيل نظام الحماية الأساسي."
                        : "Enable or disable the basic protection system."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{isArabic ? "تفعيل نظام الحماية" : "Enable Protection System"}</Label>
                        <p className="text-sm text-zinc-400">
                          {isArabic ? "تفعيل جميع ميزات الحماية الأساسية." : "Enable all basic protection features."}
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{isArabic ? "الإشعارات التلقائية" : "Automatic Notifications"}</Label>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "إرسال إشعارات عند اكتشاف تهديدات."
                            : "Send notifications when threats are detected."}
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="space-y-2">
                      <Label>{isArabic ? "مستوى الحماية" : "Protection Level"}</Label>
                      <Select defaultValue="medium">
                        <SelectTrigger className="border-[#1e1e26] bg-[#0f0f13]">
                          <SelectValue placeholder={isArabic ? "اختر مستوى الحماية" : "Select protection level"} />
                        </SelectTrigger>
                        <SelectContent className="border-[#1e1e26] bg-[#17171f]">
                          <SelectItem value="low">{isArabic ? "منخفض" : "Low"}</SelectItem>
                          <SelectItem value="medium">{isArabic ? "متوسط" : "Medium"}</SelectItem>
                          <SelectItem value="high">{isArabic ? "عالي" : "High"}</SelectItem>
                          <SelectItem value="extreme">{isArabic ? "قصوى" : "Extreme"}</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-zinc-400">
                        {isArabic
                          ? "المستوى المتوسط يوفر توازناً جيداً بين الحماية وسهولة الاستخدام."
                          : "Medium level provides a good balance between protection and usability."}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader>
                    <CardTitle>{isArabic ? "قناة السجلات" : "Logs Channel"}</CardTitle>
                    <CardDescription>
                      {isArabic
                        ? "اختر القناة التي سيتم إرسال سجلات الحماية إليها."
                        : "Choose the channel where protection logs will be sent."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>{isArabic ? "قناة السجلات" : "Logs Channel"}</Label>
                      <Select defaultValue="security-logs">
                        <SelectTrigger className="border-[#1e1e26] bg-[#0f0f13]">
                          <SelectValue placeholder={isArabic ? "اختر قناة" : "Select a channel"} />
                        </SelectTrigger>
                        <SelectContent className="border-[#1e1e26] bg-[#17171f]">
                          <SelectItem value="security-logs">{isArabic ? "سجلات-الأمان" : "security-logs"}</SelectItem>
                          <SelectItem value="mod-logs">{isArabic ? "سجلات-الإشراف" : "mod-logs"}</SelectItem>
                          <SelectItem value="general-logs">{isArabic ? "سجلات-عامة" : "general-logs"}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{isArabic ? "تسجيل جميع الأحداث" : "Log All Events"}</Label>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "تسجيل جميع أحداث الحماية، حتى الأقل خطورة."
                            : "Log all protection events, even minor ones."}
                        </p>
                      </div>
                      <Switch />
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-end">
                  <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                    <Save className="mr-2 h-4 w-4" />
                    {isArabic ? "حفظ الإعدادات" : "Save Settings"}
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="anti-spam" className="space-y-6">
                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader>
                    <CardTitle>{isArabic ? "إعدادات مكافحة السبام" : "Anti-Spam Settings"}</CardTitle>
                    <CardDescription>
                      {isArabic
                        ? "قم بتكوين إعدادات مكافحة السبام لحماية سيرفرك."
                        : "Configure anti-spam settings to protect your server."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{isArabic ? "تفعيل مكافحة السبام" : "Enable Anti-Spam"}</Label>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "اكتشاف ومنع الرسائل المتكررة والسبام."
                            : "Detect and prevent repeated messages and spam."}
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="space-y-2">
                      <Label>{isArabic ? "الحد الأقصى للرسائل" : "Maximum Messages"}</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          defaultValue="5"
                          className="w-20 border-[#1e1e26] bg-[#0f0f13]"
                          min="1"
                          max="20"
                        />
                        <span className="text-sm text-zinc-400">{isArabic ? "رسائل في" : "messages in"}</span>
                        <Input
                          type="number"
                          defaultValue="3"
                          className="w-20 border-[#1e1e26] bg-[#0f0f13]"
                          min="1"
                          max="60"
                        />
                        <span className="text-sm text-zinc-400">{isArabic ? "ثواني" : "seconds"}</span>
                      </div>
                      <p className="text-xs text-zinc-400">
                        {isArabic
                          ? "سيتم اعتبار إرسال أكثر من 5 رسائل في 3 ثوانٍ كسبام."
                          : "Sending more than 5 messages in 3 seconds will be considered spam."}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label>{isArabic ? "إجراء مكافحة السبام" : "Anti-Spam Action"}</Label>
                      <Select defaultValue="warn">
                        <SelectTrigger className="border-[#1e1e26] bg-[#0f0f13]">
                          <SelectValue placeholder={isArabic ? "اختر إجراء" : "Select an action"} />
                        </SelectTrigger>
                        <SelectContent className="border-[#1e1e26] bg-[#17171f]">
                          <SelectItem value="warn">{isArabic ? "تحذير" : "Warn"}</SelectItem>
                          <SelectItem value="mute">{isArabic ? "كتم" : "Mute"}</SelectItem>
                          <SelectItem value="kick">{isArabic ? "طرد" : "Kick"}</SelectItem>
                          <SelectItem value="ban">{isArabic ? "حظر" : "Ban"}</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-zinc-400">
                        {isArabic
                          ? "الإجراء الذي سيتم اتخاذه عند اكتشاف السبام."
                          : "The action to take when spam is detected."}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader>
                    <CardTitle>{isArabic ? "فلترة المحتوى" : "Content Filtering"}</CardTitle>
                    <CardDescription>
                      {isArabic ? "فلترة المحتوى غير المرغوب فيه في الرسائل." : "Filter unwanted content in messages."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{isArabic ? "فلترة الروابط" : "Filter Links"}</Label>
                        <p className="text-sm text-zinc-400">
                          {isArabic ? "منع الروابط غير المصرح بها." : "Block unauthorized links."}
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{isArabic ? "فلترة المنشنات الجماعية" : "Filter Mass Mentions"}</Label>
                        <p className="text-sm text-zinc-400">
                          {isArabic ? "منع المنشنات الجماعية للمستخدمين." : "Block mass user mentions."}
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{isArabic ? "فلترة الكلمات المحظورة" : "Filter Banned Words"}</Label>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "منع الرسائل التي تحتوي على كلمات محظورة."
                            : "Block messages containing banned words."}
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-end">
                  <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                    <Save className="mr-2 h-4 w-4" />
                    {isArabic ? "حفظ الإعدادات" : "Save Settings"}
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="anti-raid" className="space-y-6">
                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader>
                    <CardTitle>{isArabic ? "إعدادات مكافحة الهجمات" : "Anti-Raid Settings"}</CardTitle>
                    <CardDescription>
                      {isArabic
                        ? "حماية سيرفرك من هجمات الانضمام الجماعي."
                        : "Protect your server from mass join raids."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{isArabic ? "تفعيل مكافحة الهجمات" : "Enable Anti-Raid"}</Label>
                        <p className="text-sm text-zinc-400">
                          {isArabic ? "اكتشاف ومنع هجمات الانضمام الجماعي." : "Detect and prevent mass join raids."}
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="space-y-2">
                      <Label>{isArabic ? "عتبة الهجوم" : "Raid Threshold"}</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          defaultValue="10"
                          className="w-20 border-[#1e1e26] bg-[#0f0f13]"
                          min="5"
                          max="100"
                        />
                        <span className="text-sm text-zinc-400">{isArabic ? "انضمامات في" : "joins in"}</span>
                        <Input
                          type="number"
                          defaultValue="30"
                          className="w-20 border-[#1e1e26] bg-[#0f0f13]"
                          min="10"
                          max="300"
                        />
                        <span className="text-sm text-zinc-400">{isArabic ? "ثانية" : "seconds"}</span>
                      </div>
                      <p className="text-xs text-zinc-400">
                        {isArabic
                          ? "سيتم اعتبار انضمام أكثر من 10 أعضاء في 30 ثانية كهجوم."
                          : "More than 10 members joining in 30 seconds will be considered a raid."}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label>{isArabic ? "إجراء مكافحة الهجمات" : "Anti-Raid Action"}</Label>
                      <Select defaultValue="lockdown">
                        <SelectTrigger className="border-[#1e1e26] bg-[#0f0f13]">
                          <SelectValue placeholder={isArabic ? "اختر إجراء" : "Select an action"} />
                        </SelectTrigger>
                        <SelectContent className="border-[#1e1e26] bg-[#17171f]">
                          <SelectItem value="alert">{isArabic ? "تنبيه فقط" : "Alert Only"}</SelectItem>
                          <SelectItem value="verification">
                            {isArabic ? "تفعيل التحقق" : "Enable Verification"}
                          </SelectItem>
                          <SelectItem value="lockdown">{isArabic ? "إغلاق السيرفر" : "Lockdown Server"}</SelectItem>
                          <SelectItem value="kick">{isArabic ? "طرد المنضمين الجدد" : "Kick New Joins"}</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-zinc-400">
                        {isArabic
                          ? "الإجراء الذي سيتم اتخاذه عند اكتشاف هجوم."
                          : "The action to take when a raid is detected."}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label>{isArabic ? "مدة الإغلاق" : "Lockdown Duration"}</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          defaultValue="10"
                          className="w-20 border-[#1e1e26] bg-[#0f0f13]"
                          min="1"
                          max="60"
                        />
                        <span className="text-sm text-zinc-400">{isArabic ? "دقائق" : "minutes"}</span>
                      </div>
                      <p className="text-xs text-zinc-400">
                        {isArabic
                          ? "المدة التي سيظل فيها السيرفر مغلقًا بعد اكتشاف هجوم."
                          : "How long the server will remain in lockdown after a raid is detected."}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader>
                    <CardTitle>{isArabic ? "متطلبات العضوية" : "Membership Requirements"}</CardTitle>
                    <CardDescription>
                      {isArabic
                        ? "تعيين متطلبات للأعضاء الجدد لتقليل خطر الهجمات."
                        : "Set requirements for new members to reduce raid risk."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{isArabic ? "التحقق من عمر الحساب" : "Account Age Verification"}</Label>
                        <p className="text-sm text-zinc-400">
                          {isArabic ? "منع الحسابات الجديدة من الانضمام." : "Prevent new accounts from joining."}
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="space-y-2">
                      <Label>{isArabic ? "الحد الأدنى لعمر الحساب" : "Minimum Account Age"}</Label>
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          defaultValue="7"
                          className="w-20 border-[#1e1e26] bg-[#0f0f13]"
                          min="1"
                          max="90"
                        />
                        <span className="text-sm text-zinc-400">{isArabic ? "أيام" : "days"}</span>
                      </div>
                      <p className="text-xs text-zinc-400">
                        {isArabic
                          ? "يجب أن يكون عمر حساب المستخدم 7 أيام على الأقل للانضمام."
                          : "User account must be at least 7 days old to join."}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{isArabic ? "التحقق من رقم الهاتف" : "Phone Verification"}</Label>
                        <p className="text-sm text-zinc-400">
                          {isArabic ? "طلب التحقق من رقم الهاتف للانضمام." : "Require phone verification to join."}
                        </p>
                      </div>
                      <Switch />
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-end">
                  <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                    <Save className="mr-2 h-4 w-4" />
                    {isArabic ? "حفظ الإعدادات" : "Save Settings"}
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="logs" className="space-y-6">
                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader>
                    <CardTitle>{isArabic ? "سجلات الحماية" : "Protection Logs"}</CardTitle>
                    <CardDescription>
                      {isArabic ? "عرض سجلات أحداث الحماية الأخيرة." : "View logs of recent protection events."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5 text-red-500" />
                            <span className="font-medium">{isArabic ? "تم اكتشاف سبام" : "Spam Detected"}</span>
                          </div>
                          <Badge variant="outline" className="text-zinc-400">
                            {isArabic ? "منذ 10 دقائق" : "10 minutes ago"}
                          </Badge>
                        </div>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "User#1234 أرسل 8 رسائل في 2 ثانية. تم تطبيق إجراء: كتم لمدة 10 دقائق."
                            : "User#1234 sent 8 messages in 2 seconds. Action applied: Mute for 10 minutes."}
                        </p>
                      </div>

                      <div className="rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <UserX className="h-5 w-5 text-yellow-500" />
                            <span className="font-medium">{isArabic ? "تم حظر رابط" : "Link Blocked"}</span>
                          </div>
                          <Badge variant="outline" className="text-zinc-400">
                            {isArabic ? "منذ 25 دقيقة" : "25 minutes ago"}
                          </Badge>
                        </div>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "User#5678 حاول نشر رابط محظور. تم حذف الرسالة وإرسال تحذير."
                            : "User#5678 attempted to post a banned link. Message deleted and warning sent."}
                        </p>
                      </div>

                      <div className="rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Shield className="h-5 w-5 text-green-500" />
                            <span className="font-medium">{isArabic ? "تم تفعيل الإغلاق" : "Lockdown Activated"}</span>
                          </div>
                          <Badge variant="outline" className="text-zinc-400">
                            {isArabic ? "منذ ساعة" : "1 hour ago"}
                          </Badge>
                        </div>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "تم اكتشاف هجوم محتمل: 15 انضمام في 20 ثانية. تم تفعيل إغلاق السيرفر لمدة 10 دقائق."
                            : "Potential raid detected: 15 joins in 20 seconds. Server lockdown activated for 10 minutes."}
                        </p>
                      </div>

                      <div className="rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-4">
                        <div className="mb-2 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <MessageSquare className="h-5 w-5 text-blue-500" />
                            <span className="font-medium">
                              {isArabic ? "تم فلترة كلمات محظورة" : "Banned Words Filtered"}
                            </span>
                          </div>
                          <Badge variant="outline" className="text-zinc-400">
                            {isArabic ? "منذ 3 ساعات" : "3 hours ago"}
                          </Badge>
                        </div>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "تم حذف رسالة من User#9012 لاحتوائها على كلمات محظورة."
                            : "Message from User#9012 was deleted for containing banned words."}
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

                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader>
                    <CardTitle>{isArabic ? "تصدير السجلات" : "Export Logs"}</CardTitle>
                    <CardDescription>
                      {isArabic
                        ? "تصدير سجلات الحماية للتحليل أو الأرشفة."
                        : "Export protection logs for analysis or archiving."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>{isArabic ? "نطاق التاريخ" : "Date Range"}</Label>
                      <div className="flex items-center gap-2">
                        <Select defaultValue="last-7-days">
                          <SelectTrigger className="border-[#1e1e26] bg-[#0f0f13]">
                            <SelectValue placeholder={isArabic ? "اختر نطاق" : "Select range"} />
                          </SelectTrigger>
                          <SelectContent className="border-[#1e1e26] bg-[#17171f]">
                            <SelectItem value="today">{isArabic ? "اليوم" : "Today"}</SelectItem>
                            <SelectItem value="last-7-days">{isArabic ? "آخر 7 أيام" : "Last 7 Days"}</SelectItem>
                            <SelectItem value="last-30-days">{isArabic ? "آخر 30 يوم" : "Last 30 Days"}</SelectItem>
                            <SelectItem value="all-time">{isArabic ? "كل الوقت" : "All Time"}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>{isArabic ? "تنسيق التصدير" : "Export Format"}</Label>
                      <div className="flex items-center gap-2">
                        <Select defaultValue="json">
                          <SelectTrigger className="border-[#1e1e26] bg-[#0f0f13]">
                            <SelectValue placeholder={isArabic ? "اختر تنسيق" : "Select format"} />
                          </SelectTrigger>
                          <SelectContent className="border-[#1e1e26] bg-[#17171f]">
                            <SelectItem value="json">JSON</SelectItem>
                            <SelectItem value="csv">CSV</SelectItem>
                            <SelectItem value="txt">{isArabic ? "نص عادي" : "Plain Text"}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button
                        variant="outline"
                        className="border-[#1e1e26] hover:border-yellow-500 hover:text-yellow-500"
                      >
                        <FileWarning className="mr-2 h-4 w-4" />
                        {isArabic ? "تصدير السجلات" : "Export Logs"}
                      </Button>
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
