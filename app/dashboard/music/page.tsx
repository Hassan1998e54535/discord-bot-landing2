"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Bot,
  Music,
  Search,
  Bell,
  ChevronLeft,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  Repeat,
  Shuffle,
  Plus,
  Save,
  Trash2,
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import UserAccountMenu from "@/components/user-account-menu"
import SidebarNavigation from "@/components/sidebar-navigation"

export default function MusicPage() {
  const { isArabic } = useLanguage()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const router = useRouter()
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState([75])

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
                <h1 className="text-3xl font-bold">{isArabic ? "نظام الموسيقى" : "Music System"}</h1>
              </div>
              <p className="mt-2 text-zinc-400">
                {isArabic ? "تشغيل وإدارة الموسيقى في قنوات الصوت." : "Play and manage music in voice channels."}
              </p>
            </div>

            <Tabs defaultValue="player" className="space-y-6">
              <TabsList className="bg-[#17171f] p-1">
                <TabsTrigger value="player" className="data-[state=active]:bg-[#1e1e26]">
                  {isArabic ? "مشغل الموسيقى" : "Music Player"}
                </TabsTrigger>
                <TabsTrigger value="queue" className="data-[state=active]:bg-[#1e1e26]">
                  {isArabic ? "قائمة الانتظار" : "Queue"}
                </TabsTrigger>
                <TabsTrigger value="playlists" className="data-[state=active]:bg-[#1e1e26]">
                  {isArabic ? "قوائم التشغيل" : "Playlists"}
                </TabsTrigger>
                <TabsTrigger value="settings" className="data-[state=active]:bg-[#1e1e26]">
                  {isArabic ? "الإعدادات" : "Settings"}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="player" className="space-y-6">
                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardContent className="p-6">
                    <div className="flex flex-col items-center">
                      <div className="mb-6 h-64 w-64 overflow-hidden rounded-lg bg-gradient-to-br from-yellow-500/20 to-yellow-600/20">
                        <img
                          src="/placeholder.svg?height=256&width=256"
                          alt="Album Cover"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="mb-4 w-full text-center">
                        <h2 className="text-2xl font-bold">
                          {isArabic ? "عنوان الأغنية الحالية" : "Current Song Title"}
                        </h2>
                        <p className="text-zinc-400">{isArabic ? "اسم الفنان" : "Artist Name"}</p>
                      </div>

                      <div className="mb-4 w-full">
                        <div className="relative mb-2 h-1 w-full rounded-full bg-[#1e1e26]">
                          <div className="absolute h-full w-1/3 rounded-full bg-yellow-500"></div>
                        </div>
                        <div className="flex justify-between text-xs text-zinc-400">
                          <span>1:15</span>
                          <span>3:45</span>
                        </div>
                      </div>

                      <div className="mb-6 flex items-center justify-center gap-4">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-10 w-10 rounded-full text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                        >
                          <SkipBack className="h-5 w-5" />
                        </Button>
                        <Button
                          variant="default"
                          size="icon"
                          className="h-14 w-14 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700"
                          onClick={() => setIsPlaying(!isPlaying)}
                        >
                          {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-10 w-10 rounded-full text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                        >
                          <SkipForward className="h-5 w-5" />
                        </Button>
                      </div>

                      <div className="flex w-full items-center justify-between">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-10 w-10 rounded-full text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                        >
                          <Shuffle className="h-5 w-5" />
                        </Button>
                        <div className="flex items-center gap-2">
                          <Volume2 className="h-5 w-5 text-zinc-400" />
                          <Slider value={volume} onValueChange={setVolume} max={100} step={1} className="w-32" />
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-10 w-10 rounded-full text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                        >
                          <Repeat className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader className="pb-2">
                    <CardTitle>{isArabic ? "إضافة أغنية" : "Add Song"}</CardTitle>
                    <CardDescription>
                      {isArabic ? "أضف أغنية جديدة إلى قائمة التشغيل." : "Add a new song to the playlist."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2">
                      <Input
                        type="text"
                        placeholder={isArabic ? "رابط الأغنية أو اسم البحث" : "Song URL or search query"}
                        className="border-[#1e1e26] bg-[#0f0f13]"
                      />
                      <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                        <Play className="mr-2 h-4 w-4" />
                        {isArabic ? "تشغيل" : "Play"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="queue" className="space-y-6">
                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader className="pb-2">
                    <CardTitle>{isArabic ? "قائمة الانتظار الحالية" : "Current Queue"}</CardTitle>
                    <CardDescription>{isArabic ? "الأغاني في قائمة الانتظار." : "Songs in the queue."}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-500/20 to-yellow-600/20">
                            <Music className="h-5 w-5 text-yellow-500" />
                          </div>
                          <div>
                            <h4 className="font-medium">{isArabic ? "عنوان الأغنية الحالية" : "Current Song Title"}</h4>
                            <p className="text-xs text-zinc-400">{isArabic ? "اسم الفنان" : "Artist Name"}</p>
                          </div>
                        </div>
                        <Badge className="bg-yellow-500 text-black">{isArabic ? "قيد التشغيل" : "Now Playing"}</Badge>
                      </div>

                      <div className="flex items-center justify-between rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e1e26]">
                            <Music className="h-5 w-5 text-zinc-400" />
                          </div>
                          <div>
                            <h4 className="font-medium">{isArabic ? "عنوان الأغنية التالية" : "Next Song Title"}</h4>
                            <p className="text-xs text-zinc-400">{isArabic ? "اسم الفنان" : "Artist Name"}</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="flex items-center justify-between rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e1e26]">
                            <Music className="h-5 w-5 text-zinc-400" />
                          </div>
                          <div>
                            <h4 className="font-medium">{isArabic ? "عنوان أغنية أخرى" : "Another Song Title"}</h4>
                            <p className="text-xs text-zinc-400">{isArabic ? "اسم الفنان" : "Artist Name"}</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="flex items-center justify-between rounded-lg border border-[#1e1e26] bg-[#0f0f13] p-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e1e26]">
                            <Music className="h-5 w-5 text-zinc-400" />
                          </div>
                          <div>
                            <h4 className="font-medium">{isArabic ? "عنوان أغنية أخرى" : "Another Song Title"}</h4>
                            <p className="text-xs text-zinc-400">{isArabic ? "اسم الفنان" : "Artist Name"}</p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-zinc-400 hover:bg-[#1e1e26] hover:text-white"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="mt-4 flex justify-between">
                      <Button
                        variant="outline"
                        className="border-[#1e1e26] hover:border-yellow-500 hover:text-yellow-500"
                      >
                        {isArabic ? "مسح القائمة" : "Clear Queue"}
                      </Button>
                      <Button
                        variant="outline"
                        className="border-[#1e1e26] hover:border-yellow-500 hover:text-yellow-500"
                      >
                        {isArabic ? "حفظ كقائمة تشغيل" : "Save as Playlist"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="playlists" className="space-y-6">
                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>{isArabic ? "قوائم التشغيل" : "Playlists"}</CardTitle>
                        <CardDescription>
                          {isArabic ? "قوائم التشغيل المحفوظة." : "Your saved playlists."}
                        </CardDescription>
                      </div>
                      <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                        <Plus className="mr-2 h-4 w-4" />
                        {isArabic ? "إنشاء قائمة جديدة" : "Create New"}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      <div className="group relative overflow-hidden rounded-lg border border-[#1e1e26] bg-[#0f0f13]">
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70"></div>
                        <img
                          src="/placeholder.svg?height=150&width=300"
                          alt="Playlist Cover"
                          className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h3 className="mb-1 text-lg font-bold">{isArabic ? "أغاني مفضلة" : "Favorite Songs"}</h3>
                          <p className="text-xs text-zinc-300">{isArabic ? "15 أغنية" : "15 songs"}</p>
                        </div>
                        <div className="absolute right-2 top-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <Button size="icon" className="h-8 w-8 rounded-full bg-black/50 text-white hover:bg-black/70">
                            <Play className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="group relative overflow-hidden rounded-lg border border-[#1e1e26] bg-[#0f0f13]">
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70"></div>
                        <img
                          src="/placeholder.svg?height=150&width=300"
                          alt="Playlist Cover"
                          className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h3 className="mb-1 text-lg font-bold">{isArabic ? "موسيقى هادئة" : "Chill Music"}</h3>
                          <p className="text-xs text-zinc-300">{isArabic ? "8 أغاني" : "8 songs"}</p>
                        </div>
                        <div className="absolute right-2 top-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <Button size="icon" className="h-8 w-8 rounded-full bg-black/50 text-white hover:bg-black/70">
                            <Play className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="group relative overflow-hidden rounded-lg border border-[#1e1e26] bg-[#0f0f13]">
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70"></div>
                        <img
                          src="/placeholder.svg?height=150&width=300"
                          alt="Playlist Cover"
                          className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h3 className="mb-1 text-lg font-bold">{isArabic ? "حفلة" : "Party"}</h3>
                          <p className="text-xs text-zinc-300">{isArabic ? "12 أغنية" : "12 songs"}</p>
                        </div>
                        <div className="absolute right-2 top-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <Button size="icon" className="h-8 w-8 rounded-full bg-black/50 text-white hover:bg-black/70">
                            <Play className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="settings" className="space-y-6">
                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader className="pb-2">
                    <CardTitle>{isArabic ? "إعدادات الموسيقى" : "Music Settings"}</CardTitle>
                    <CardDescription>
                      {isArabic ? "تخصيص إعدادات مشغل الموسيقى." : "Customize music player settings."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>{isArabic ? "جودة الصوت" : "Audio Quality"}</Label>
                          <p className="text-sm text-zinc-400">
                            {isArabic ? "اختر جودة الصوت للموسيقى." : "Choose the audio quality for music."}
                          </p>
                        </div>
                        <Select defaultValue="high">
                          <SelectTrigger className="w-[180px] border-[#1e1e26] bg-[#0f0f13]">
                            <SelectValue placeholder={isArabic ? "اختر الجودة" : "Select quality"} />
                          </SelectTrigger>
                          <SelectContent className="border-[#1e1e26] bg-[#17171f]">
                            <SelectItem value="low">{isArabic ? "منخفضة" : "Low"}</SelectItem>
                            <SelectItem value="medium">{isArabic ? "متوسطة" : "Medium"}</SelectItem>
                            <SelectItem value="high">{isArabic ? "عالية" : "High"}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>{isArabic ? "التشغيل التلقائي" : "Autoplay"}</Label>
                          <p className="text-sm text-zinc-400">
                            {isArabic
                              ? "تشغيل الأغاني تلقائيًا من قائمة الانتظار."
                              : "Automatically play songs from the queue."}
                          </p>
                        </div>
                        <Switch defaultChecked />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>{isArabic ? "تخطي الأغاني المكررة" : "Skip Duplicate Songs"}</Label>
                          <p className="text-sm text-zinc-400">
                            {isArabic
                              ? "تخطي الأغاني المكررة في قائمة الانتظار."
                              : "Skip duplicate songs in the queue."}
                          </p>
                        </div>
                        <Switch defaultChecked />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>{isArabic ? "إظهار كلمات الأغاني" : "Show Lyrics"}</Label>
                          <p className="text-sm text-zinc-400">
                            {isArabic ? "عرض كلمات الأغاني أثناء التشغيل." : "Display lyrics during playback."}
                          </p>
                        </div>
                        <Switch />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>{isArabic ? "الحد الأقصى لمدة الأغنية" : "Maximum Song Duration"}</Label>
                          <p className="text-sm text-zinc-400">
                            {isArabic
                              ? "تعيين الحد الأقصى لمدة الأغنية (بالدقائق)."
                              : "Set maximum song duration (in minutes)."}
                          </p>
                        </div>
                        <Input
                          type="number"
                          defaultValue="10"
                          className="w-20 border-[#1e1e26] bg-[#0f0f13]"
                          min="1"
                          max="60"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                        <Save className="mr-2 h-4 w-4" />
                        {isArabic ? "حفظ الإعدادات" : "Save Settings"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-[#1e1e26] bg-[#17171f]">
                  <CardHeader className="pb-2">
                    <CardTitle>{isArabic ? "إعدادات القناة" : "Channel Settings"}</CardTitle>
                    <CardDescription>
                      {isArabic ? "إعدادات قناة الصوت والإعلانات." : "Voice channel and announcement settings."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>{isArabic ? "قناة الصوت الافتراضية" : "Default Voice Channel"}</Label>
                          <p className="text-sm text-zinc-400">
                            {isArabic
                              ? "اختر قناة الصوت الافتراضية للموسيقى."
                              : "Choose the default voice channel for music."}
                          </p>
                        </div>
                        <Select defaultValue="general">
                          <SelectTrigger className="w-[180px] border-[#1e1e26] bg-[#0f0f13]">
                            <SelectValue placeholder={isArabic ? "اختر قناة" : "Select channel"} />
                          </SelectTrigger>
                          <SelectContent className="border-[#1e1e26] bg-[#17171f]">
                            <SelectItem value="general">{isArabic ? "عام" : "General"}</SelectItem>
                            <SelectItem value="music">{isArabic ? "موسيقى" : "Music"}</SelectItem>
                            <SelectItem value="gaming">{isArabic ? "ألعاب" : "Gaming"}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>{isArabic ? "إعلانات الأغاني" : "Song Announcements"}</Label>
                          <p className="text-sm text-zinc-400">
                            {isArabic
                              ? "إرسال إعلان في قناة النصوص عند تشغيل أغنية جديدة."
                              : "Send an announcement in text channel when a new song plays."}
                          </p>
                        </div>
                        <Switch defaultChecked />
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>{isArabic ? "قناة إعلانات الموسيقى" : "Music Announcement Channel"}</Label>
                          <p className="text-sm text-zinc-400">
                            {isArabic
                              ? "اختر قناة النصوص لإعلانات الموسيقى."
                              : "Choose the text channel for music announcements."}
                          </p>
                        </div>
                        <Select defaultValue="music-chat">
                          <SelectTrigger className="w-[180px] border-[#1e1e26] bg-[#0f0f13]">
                            <SelectValue placeholder={isArabic ? "اختر قناة" : "Select channel"} />
                          </SelectTrigger>
                          <SelectContent className="border-[#1e1e26] bg-[#17171f]">
                            <SelectItem value="general">{isArabic ? "عام" : "General"}</SelectItem>
                            <SelectItem value="music-chat">{isArabic ? "دردشة-الموسيقى" : "music-chat"}</SelectItem>
                            <SelectItem value="bot-commands">{isArabic ? "أوامر-البوت" : "bot-commands"}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                        <Save className="mr-2 h-4 w-4" />
                        {isArabic ? "حفظ الإعدادات" : "Save Settings"}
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
