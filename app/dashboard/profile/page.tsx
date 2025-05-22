"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Bot, Camera, ChevronLeft, User, Bell, Lock, Globe, Save } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function ProfilePage() {
  const { isArabic } = useLanguage()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("general")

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
              onClick={() => router.back()}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 text-black">
                <Bot className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold">{isArabic ? "بوت ديسكورد" : "Discord Bot"}</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto p-6">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold">{isArabic ? "الملف الشخصي" : "Profile"}</h1>
          <p className="text-zinc-400">
            {isArabic
              ? "إدارة معلومات حسابك وإعدادات الخصوصية والإشعارات."
              : "Manage your account information, privacy settings, and notifications."}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-4">
          {/* Sidebar */}
          <Card className="border-[#1e1e26] bg-[#17171f] md:col-span-1">
            <CardContent className="p-4">
              <div className="flex flex-col items-center space-y-4 py-6">
                <div className="relative">
                  <Avatar className="h-24 w-24 overflow-hidden rounded-full bg-gradient-to-br from-purple-400 to-purple-600">
                    <AvatarImage src="/placeholder.svg?height=96&width=96" alt="صورة المستخدم" />
                    <AvatarFallback>A</AvatarFallback>
                  </Avatar>
                  <Button
                    size="icon"
                    className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-yellow-500 text-black hover:bg-yellow-600"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
                <div className="text-center">
                  <h2 className="text-xl font-bold">Admin</h2>
                  <p className="text-sm text-zinc-400">admin@example.com</p>
                </div>
                <Badge className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black">
                  {isArabic ? "مشرف" : "Administrator"}
                </Badge>
              </div>

              <div className="mt-6 space-y-1">
                <Button
                  variant={activeTab === "general" ? "secondary" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => setActiveTab("general")}
                >
                  <User className="mr-2 h-4 w-4" />
                  {isArabic ? "المعلومات العامة" : "General Information"}
                </Button>
                <Button
                  variant={activeTab === "security" ? "secondary" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => setActiveTab("security")}
                >
                  <Lock className="mr-2 h-4 w-4" />
                  {isArabic ? "الأمان" : "Security"}
                </Button>
                <Button
                  variant={activeTab === "notifications" ? "secondary" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => setActiveTab("notifications")}
                >
                  <Bell className="mr-2 h-4 w-4" />
                  {isArabic ? "الإشعارات" : "Notifications"}
                </Button>
                <Button
                  variant={activeTab === "preferences" ? "secondary" : "ghost"}
                  className="w-full justify-start"
                  onClick={() => setActiveTab("preferences")}
                >
                  <Globe className="mr-2 h-4 w-4" />
                  {isArabic ? "التفضيلات" : "Preferences"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Main Content */}
          <div className="md:col-span-3">
            {activeTab === "general" && (
              <Card className="border-[#1e1e26] bg-[#17171f]">
                <CardHeader>
                  <CardTitle>{isArabic ? "المعلومات العامة" : "General Information"}</CardTitle>
                  <CardDescription>
                    {isArabic ? "تحديث معلومات ملفك الشخصي الأساسية." : "Update your basic profile information."}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">{isArabic ? "الاسم الأول" : "First Name"}</Label>
                      <Input
                        id="firstName"
                        placeholder={isArabic ? "أدخل الاسم الأول" : "Enter first name"}
                        defaultValue="Admin"
                        className="border-[#1e1e26] bg-[#0f0f13]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">{isArabic ? "الاسم الأخير" : "Last Name"}</Label>
                      <Input
                        id="lastName"
                        placeholder={isArabic ? "أدخل الاسم الأخير" : "Enter last name"}
                        defaultValue="User"
                        className="border-[#1e1e26] bg-[#0f0f13]"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">{isArabic ? "البريد الإلكتروني" : "Email"}</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder={isArabic ? "أدخل البريد الإلكتروني" : "Enter email"}
                      defaultValue="admin@example.com"
                      className="border-[#1e1e26] bg-[#0f0f13]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="username">{isArabic ? "اسم المستخدم" : "Username"}</Label>
                    <Input
                      id="username"
                      placeholder={isArabic ? "أدخل اسم المستخدم" : "Enter username"}
                      defaultValue="admin"
                      className="border-[#1e1e26] bg-[#0f0f13]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">{isArabic ? "نبذة عنك" : "Bio"}</Label>
                    <Textarea
                      id="bio"
                      placeholder={isArabic ? "أدخل نبذة عنك" : "Enter your bio"}
                      defaultValue="مدير بوت ديسكورد"
                      className="min-h-[100px] border-[#1e1e26] bg-[#0f0f13]"
                    />
                  </div>
                </CardContent>
                <CardFooter className="justify-end">
                  <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                    <Save className="mr-2 h-4 w-4" />
                    {isArabic ? "حفظ التغييرات" : "Save Changes"}
                  </Button>
                </CardFooter>
              </Card>
            )}

            {activeTab === "security" && (
              <Card className="border-[#1e1e26] bg-[#17171f]">
                <CardHeader>
                  <CardTitle>{isArabic ? "الأمان" : "Security"}</CardTitle>
                  <CardDescription>
                    {isArabic ? "إدارة كلمة المرور وإعدادات الأمان." : "Manage your password and security settings."}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">{isArabic ? "كلمة المرور الحالية" : "Current Password"}</Label>
                    <Input
                      id="currentPassword"
                      type="password"
                      placeholder={isArabic ? "أدخل كلمة المرور الحالية" : "Enter current password"}
                      className="border-[#1e1e26] bg-[#0f0f13]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">{isArabic ? "كلمة المرور الجديدة" : "New Password"}</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      placeholder={isArabic ? "أدخل كلمة المرور الجديدة" : "Enter new password"}
                      className="border-[#1e1e26] bg-[#0f0f13]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">
                      {isArabic ? "تأكيد كلمة المرور الجديدة" : "Confirm New Password"}
                    </Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder={isArabic ? "أكد كلمة المرور الجديدة" : "Confirm new password"}
                      className="border-[#1e1e26] bg-[#0f0f13]"
                    />
                  </div>

                  <div className="rounded-lg border border-[#1e1e26] p-4">
                    <h3 className="mb-2 text-lg font-medium">
                      {isArabic ? "المصادقة الثنائية" : "Two-Factor Authentication"}
                    </h3>
                    <p className="mb-4 text-sm text-zinc-400">
                      {isArabic
                        ? "تعزيز أمان حسابك باستخدام المصادقة الثنائية."
                        : "Enhance your account security with two-factor authentication."}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Switch id="2fa" />
                        <Label htmlFor="2fa">{isArabic ? "تفعيل" : "Enable"}</Label>
                      </div>
                      <Button
                        variant="outline"
                        className="border-[#1e1e26] hover:border-yellow-500 hover:text-yellow-500"
                      >
                        {isArabic ? "إعداد" : "Setup"}
                      </Button>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="justify-end">
                  <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                    <Save className="mr-2 h-4 w-4" />
                    {isArabic ? "حفظ التغييرات" : "Save Changes"}
                  </Button>
                </CardFooter>
              </Card>
            )}

            {activeTab === "notifications" && (
              <Card className="border-[#1e1e26] bg-[#17171f]">
                <CardHeader>
                  <CardTitle>{isArabic ? "الإشعارات" : "Notifications"}</CardTitle>
                  <CardDescription>
                    {isArabic ? "تخصيص إعدادات الإشعارات الخاصة بك." : "Customize your notification preferences."}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">
                          {isArabic ? "إشعارات البريد الإلكتروني" : "Email Notifications"}
                        </h3>
                        <p className="text-sm text-zinc-400">
                          {isArabic ? "تلقي إشعارات عبر البريد الإلكتروني." : "Receive notifications via email."}
                        </p>
                      </div>
                      <Switch id="emailNotifications" defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{isArabic ? "إشعارات التذاكر" : "Ticket Notifications"}</h3>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "تلقي إشعارات عند إنشاء تذاكر جديدة أو تحديثها."
                            : "Receive notifications when new tickets are created or updated."}
                        </p>
                      </div>
                      <Switch id="ticketNotifications" defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{isArabic ? "إشعارات الأمان" : "Security Notifications"}</h3>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "تلقي إشعارات عند تسجيل الدخول من جهاز جديد."
                            : "Receive notifications when logging in from a new device."}
                        </p>
                      </div>
                      <Switch id="securityNotifications" defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{isArabic ? "إشعارات التحديثات" : "Update Notifications"}</h3>
                        <p className="text-sm text-zinc-400">
                          {isArabic
                            ? "تلقي إشعارات عن تحديثات البوت والميزات الجديدة."
                            : "Receive notifications about bot updates and new features."}
                        </p>
                      </div>
                      <Switch id="updateNotifications" defaultChecked />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="justify-end">
                  <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                    <Save className="mr-2 h-4 w-4" />
                    {isArabic ? "حفظ التغييرات" : "Save Changes"}
                  </Button>
                </CardFooter>
              </Card>
            )}

            {activeTab === "preferences" && (
              <Card className="border-[#1e1e26] bg-[#17171f]">
                <CardHeader>
                  <CardTitle>{isArabic ? "التفضيلات" : "Preferences"}</CardTitle>
                  <CardDescription>
                    {isArabic ? "تخصيص تجربة استخدامك للبوت." : "Customize your bot experience."}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{isArabic ? "الوضع المظلم" : "Dark Mode"}</h3>
                        <p className="text-sm text-zinc-400">
                          {isArabic ? "استخدام الوضع المظلم للواجهة." : "Use dark mode for the interface."}
                        </p>
                      </div>
                      <Switch id="darkMode" defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{isArabic ? "اللغة" : "Language"}</h3>
                        <p className="text-sm text-zinc-400">
                          {isArabic ? "تغيير لغة الواجهة." : "Change interface language."}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant={isArabic ? "default" : "outline"}
                          size="sm"
                          className={
                            isArabic
                              ? "bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700"
                              : "border-[#1e1e26] hover:border-yellow-500 hover:text-yellow-500"
                          }
                        >
                          العربية
                        </Button>
                        <Button
                          variant={!isArabic ? "default" : "outline"}
                          size="sm"
                          className={
                            !isArabic
                              ? "bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700"
                              : "border-[#1e1e26] hover:border-yellow-500 hover:text-yellow-500"
                          }
                        >
                          English
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{isArabic ? "تنبيهات صوتية" : "Sound Alerts"}</h3>
                        <p className="text-sm text-zinc-400">
                          {isArabic ? "تشغيل تنبيهات صوتية للإشعارات." : "Play sound alerts for notifications."}
                        </p>
                      </div>
                      <Switch id="soundAlerts" defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">{isArabic ? "تلميحات الأدوات" : "Tooltips"}</h3>
                        <p className="text-sm text-zinc-400">
                          {isArabic ? "عرض تلميحات الأدوات للمساعدة." : "Show tooltips for help."}
                        </p>
                      </div>
                      <Switch id="tooltips" defaultChecked />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="justify-end">
                  <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                    <Save className="mr-2 h-4 w-4" />
                    {isArabic ? "حفظ التغييرات" : "Save Changes"}
                  </Button>
                </CardFooter>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
