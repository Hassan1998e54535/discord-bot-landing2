"use client"

import { useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Bot,
  ArrowRight,
  Shield,
  Music,
  Ticket,
  Zap,
  Sparkles,
  Gamepad2,
  Users,
  MessageSquare,
  Headphones,
  Server,
  Clock,
  ChevronRight,
  Github,
  Twitter,
  DiscIcon as Discord,
} from "lucide-react"
import FeatureCard from "@/components/feature-card"
import CommandDemo from "@/components/command-demo"
import HeroBot from "@/components/hero-bot"
import StatsCounter from "@/components/stats-counter"
import MainNav from "@/components/main-nav"
import { useLanguage } from "@/lib/language-context"

export default function Home() {
  const { isArabic } = useLanguage()

  // استخدام useEffect للتأكد من أن الروابط الداخلية تعمل بشكل صحيح
  useEffect(() => {
    // التعامل مع النقر على الروابط الداخلية
    const handleInternalLinks = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const anchor = target.closest("a")

      if (anchor && anchor.getAttribute("href")?.startsWith("#")) {
        e.preventDefault()
        const id = anchor.getAttribute("href")?.substring(1)
        const element = document.getElementById(id || "")

        if (element) {
          element.scrollIntoView({ behavior: "smooth" })
        }
      }
    }

    document.addEventListener("click", handleInternalLinks)

    return () => {
      document.removeEventListener("click", handleInternalLinks)
    }
  }, [])

  const features = [
    {
      title: isArabic ? "نظام حماية متطور" : "Advanced Protection System",
      description: isArabic
        ? "حماية سيرفرك من الهجمات والسبام والمحتوى الضار بنظام حماية ذكي ومتطور"
        : "Protect your server from raids, spam, and harmful content with an intelligent protection system",
      icon: Shield,
    },
    {
      title: isArabic ? "نظام موسيقى عالي الجودة" : "High-Quality Music System",
      description: isArabic
        ? "استمتع بتشغيل الموسيقى بجودة عالية من مختلف المصادر مع قوائم تشغيل وإعدادات متقدمة"
        : "Enjoy high-quality music playback from various sources with playlists and advanced settings",
      icon: Music,
    },
    {
      title: isArabic ? "نظام تذاكر متكامل" : "Complete Ticket System",
      description: isArabic
        ? "نظام تذاكر احترافي لإدارة طلبات المستخدمين والدعم الفني بكفاءة عالية"
        : "Professional ticket system to efficiently manage user requests and technical support",
      icon: Ticket,
    },
    {
      title: isArabic ? "أوامر مخصصة" : "Custom Commands",
      description: isArabic
        ? "إنشاء أوامر مخصصة تناسب احتياجات سيرفرك الخاص بسهولة ومرونة"
        : "Create custom commands that suit your server's needs with ease and flexibility",
      icon: MessageSquare,
    },
    {
      title: isArabic ? "ألعاب متنوعة" : "Various Games",
      description: isArabic
        ? "مجموعة متنوعة من الألعاب الممتعة لإضفاء المرح والتفاعل في سيرفرك"
        : "A variety of fun games to add entertainment and interaction to your server",
      icon: Gamepad2,
    },
    {
      title: isArabic ? "نظام مستويات وترحيب" : "Leveling & Welcome System",
      description: isArabic
        ? "نظام مستويات متكامل مع رسائل ترحيب مخصصة للأعضاء الجدد"
        : "Integrated leveling system with customized welcome messages for new members",
      icon: Users,
    },
  ]

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <MainNav />

      {/* Hero Section */}
      <section className="relative pt-32">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-yellow-500/10 blur-3xl"></div>
          <div className="absolute -right-20 top-40 h-64 w-64 rounded-full bg-yellow-500/10 blur-3xl"></div>
        </div>

        <div className="container relative mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-2">
            <div className="flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Badge className="mb-4 bg-yellow-500/10 text-yellow-500">
                  {isArabic ? "بوت ديسكورد متطور" : "Advanced Discord Bot"}
                </Badge>
                <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                  {isArabic ? (
                    <>
                      بوت ديسكورد <span className="text-yellow-500">متكامل</span> لتحسين تجربة سيرفرك
                    </>
                  ) : (
                    <>
                      A <span className="text-yellow-500">complete</span> Discord bot to enhance your server
                    </>
                  )}
                </h1>
                <p className="mb-8 text-lg text-zinc-400">
                  {isArabic
                    ? "بوت ديسكورد متطور يجمع كل الميزات التي تحتاجها في مكان واحد: حماية، موسيقى، تذاكر، ألعاب، وأكثر!"
                    : "An advanced Discord bot that combines all the features you need in one place: protection, music, tickets, games, and more!"}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                    {isArabic ? "أضف البوت لسيرفرك" : "Add Bot to Server"}
                    <ArrowRight className="mr-2 h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    className="border-zinc-700 hover:border-yellow-500 hover:text-yellow-500"
                    onClick={() => {
                      const commandsSection = document.getElementById("commands")
                      if (commandsSection) {
                        commandsSection.scrollIntoView({ behavior: "smooth" })
                      }
                    }}
                  >
                    {isArabic ? "عرض الأوامر" : "View Commands"}
                  </Button>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center justify-center"
            >
              <HeroBot />
            </motion.div>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-4">
            <StatsCounter end={1200} suffix="+" label={isArabic ? "سيرفر نشط" : "Active Servers"} />
            <StatsCounter end={250000} suffix="+" label={isArabic ? "مستخدم" : "Users"} />
            <StatsCounter end={99.9} suffix="%" label={isArabic ? "وقت التشغيل" : "Uptime"} />
            <StatsCounter end={24} suffix="/7" label={isArabic ? "دعم فني" : "Support"} />
          </div>
        </div>

        <div className="mt-20 h-20 w-full bg-gradient-to-r from-yellow-500/5 via-yellow-500/10 to-yellow-500/5"></div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <Badge className="mb-4 bg-yellow-500/10 text-yellow-500">{isArabic ? "المميزات" : "Features"}</Badge>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              {isArabic ? "ميزات متقدمة لتحسين سيرفرك" : "Advanced Features to Enhance Your Server"}
            </h2>
            <p className="mx-auto max-w-2xl text-zinc-400">
              {isArabic
                ? "مجموعة شاملة من الميزات المتقدمة التي تجعل سيرفر الديسكورد الخاص بك أكثر أماناً وتفاعلاً ومتعة"
                : "A comprehensive set of advanced features that make your Discord server safer, more interactive, and more fun"}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Commands Demo Section */}
      <section id="commands" className="py-20 bg-[#0f0f13] scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <Badge className="mb-4 bg-yellow-500/10 text-yellow-500">{isArabic ? "الأوامر" : "Commands"}</Badge>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              {isArabic ? "أوامر سهلة الاستخدام" : "Easy-to-Use Commands"}
            </h2>
            <p className="mx-auto max-w-2xl text-zinc-400">
              {isArabic
                ? "مجموعة متنوعة من الأوامر البسيطة والقوية لإدارة سيرفرك بكفاءة"
                : "A diverse set of simple yet powerful commands to efficiently manage your server"}
            </p>
          </div>

          <CommandDemo />
        </div>
      </section>

      {/* Premium Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <Badge className="mb-4 bg-yellow-500/10 text-yellow-500">
              {isArabic ? "ميزات بريميوم" : "Premium Features"}
            </Badge>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              {isArabic ? "ارتقِ بسيرفرك مع الميزات المتقدمة" : "Elevate Your Server with Advanced Features"}
            </h2>
            <p className="mx-auto max-w-2xl text-zinc-400">
              {isArabic
                ? "اكتشف الميزات الحصرية المتاحة للمشتركين في الباقات المدفوعة"
                : "Discover exclusive features available to premium subscribers"}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-lg border border-zinc-800 bg-[#13131a] p-1"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-yellow-600/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
              <div className="relative p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 text-yellow-500">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">
                  {isArabic ? "استجابة فائقة السرعة" : "Ultra-Fast Response"}
                </h3>
                <p className="mb-4 text-sm text-zinc-400">
                  {isArabic
                    ? "استمتع بزمن استجابة أقل من 100 مللي ثانية مع خوادم مخصصة عالية الأداء"
                    : "Enjoy response times under 100ms with dedicated high-performance servers"}
                </p>
                <ul className="mb-6 space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{isArabic ? "خوادم مخصصة عالية الأداء" : "Dedicated high-performance servers"}</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{isArabic ? "زمن استجابة أقل من 100ms" : "Response time under 100ms"}</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{isArabic ? "أولوية في معالجة الطلبات" : "Priority request processing"}</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-lg border border-zinc-800 bg-[#13131a] p-1"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-purple-600/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
              <div className="relative p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-600/20 text-purple-500">
                  <Sparkles className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{isArabic ? "تخصيص متقدم" : "Advanced Customization"}</h3>
                <p className="mb-4 text-sm text-zinc-400">
                  {isArabic
                    ? "خصص البوت بالكامل ليناسب هوية سيرفرك مع إمكانيات تخصيص غير محدودة"
                    : "Fully customize the bot to match your server's identity with unlimited customization options"}
                </p>
                <ul className="mb-6 space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{isArabic ? "رسائل ترحيب مخصصة" : "Custom welcome messages"}</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{isArabic ? "أوامر مخصصة غير محدودة" : "Unlimited custom commands"}</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{isArabic ? "تخصيص واجهة البوت" : "Bot interface customization"}</span>
                  </li>
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-lg border border-zinc-800 bg-[#13131a] p-1"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-blue-600/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
              <div className="relative p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20 text-blue-500">
                  <Headphones className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{isArabic ? "دعم فني متميز" : "Premium Support"}</h3>
                <p className="mb-4 text-sm text-zinc-400">
                  {isArabic
                    ? "احصل على دعم فني متميز على مدار الساعة مع زمن استجابة سريع"
                    : "Get premium 24/7 support with fast response times"}
                </p>
                <ul className="mb-6 space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{isArabic ? "دعم فني على مدار الساعة" : "24/7 technical support"}</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{isArabic ? "قناة دعم مخصصة" : "Dedicated support channel"}</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <svg className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{isArabic ? "مساعدة في الإعداد والتكوين" : "Setup and configuration assistance"}</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/pricing">
              <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                {isArabic ? "اكتشف جميع الميزات المتقدمة" : "Discover All Premium Features"}
                <ChevronRight className="mr-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 bg-[#0f0f13] scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <Badge className="mb-4 bg-yellow-500/10 text-yellow-500">{isArabic ? "الإحصائيات" : "Statistics"}</Badge>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">
              {isArabic ? "أرقام تتحدث عن نفسها" : "Numbers That Speak for Themselves"}
            </h2>
            <p className="mx-auto max-w-2xl text-zinc-400">
              {isArabic
                ? "إحصائيات وأرقام تعكس مدى نجاح وموثوقية البوت في خدمة آلاف السيرفرات"
                : "Statistics and figures that reflect the success and reliability of the bot in serving thousands of servers"}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-lg border border-zinc-800 bg-[#13131a] p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 text-yellow-500">
                <Server className="h-6 w-6" />
              </div>
              <div className="text-3xl font-bold">1,200+</div>
              <div className="mt-1 text-sm text-zinc-400">{isArabic ? "سيرفر نشط" : "Active Servers"}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="rounded-lg border border-zinc-800 bg-[#13131a] p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/20 to-purple-600/20 text-purple-500">
                <Users className="h-6 w-6" />
              </div>
              <div className="text-3xl font-bold">250,000+</div>
              <div className="mt-1 text-sm text-zinc-400">{isArabic ? "مستخدم" : "Users"}</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="rounded-lg border border-zinc-800 bg-[#13131a] p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20 text-blue-500">
                <MessageSquare className="h-6 w-6" />
              </div>
              <div className="text-3xl font-bold">10M+</div>
              <div className="mt-1 text-sm text-zinc-400">
                {isArabic ? "أمر منفذ شهرياً" : "Commands Executed Monthly"}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="rounded-lg border border-zinc-800 bg-[#13131a] p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-green-500/20 to-green-600/20 text-green-500">
                <Clock className="h-6 w-6" />
              </div>
              <div className="text-3xl font-bold">99.9%</div>
              <div className="mt-1 text-sm text-zinc-400">{isArabic ? "وقت التشغيل" : "Uptime"}</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="overflow-hidden rounded-lg bg-gradient-to-r from-yellow-500/20 via-yellow-500/10 to-yellow-500/20 p-1">
            <div className="rounded-lg bg-[#13131a] p-8 md:p-12">
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                    {isArabic
                      ? "جاهز لتحسين تجربة سيرفر الديسكورد الخاص بك؟"
                      : "Ready to enhance your Discord server experience?"}
                  </h2>
                  <p className="mb-6 text-zinc-400">
                    {isArabic
                      ? "أضف البوت إلى سيرفرك الآن واستمتع بجميع الميزات المتقدمة. لا حاجة لإعدادات معقدة، فقط أضف البوت وابدأ على الفور!"
                      : "Add the bot to your server now and enjoy all the advanced features. No need for complex setup, just add the bot and start immediately!"}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black hover:from-yellow-600 hover:to-yellow-700">
                      {isArabic ? "أضف البوت لسيرفرك" : "Add Bot to Server"}
                      <ArrowRight className="mr-2 h-4 w-4" />
                    </Button>
                    <Link href="/support">
                      <Button
                        variant="outline"
                        className="border-zinc-700 hover:border-yellow-500 hover:text-yellow-500"
                      >
                        {isArabic ? "تواصل معنا" : "Contact Us"}
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="relative h-64 w-64">
                    <div className="absolute inset-0 animate-pulse rounded-full bg-yellow-500/20 blur-xl"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 text-black">
                        <Bot className="h-16 w-16" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-[#0a0a0f] py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 text-black">
                  <Bot className="h-5 w-5" />
                </div>
                <span className="text-xl font-bold">{isArabic ? "بوت ديسكورد" : "Discord Bot"}</span>
              </div>
              <p className="mb-4 text-sm text-zinc-400">
                {isArabic
                  ? "بوت ديسكورد متطور يجمع كل الميزات التي تحتاجها في مكان واحد لتحسين تجربة سيرفرك."
                  : "An advanced Discord bot that combines all the features you need in one place to enhance your server experience."}
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-zinc-400 transition-colors hover:text-yellow-500"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Discord className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-zinc-400 transition-colors hover:text-yellow-500"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-zinc-400 transition-colors hover:text-yellow-500"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold">{isArabic ? "روابط سريعة" : "Quick Links"}</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/#features" className="text-zinc-400 transition-colors hover:text-yellow-500">
                    {isArabic ? "المميزات" : "Features"}
                  </Link>
                </li>
                <li>
                  <Link href="/#commands" className="text-zinc-400 transition-colors hover:text-yellow-500">
                    {isArabic ? "الأوامر" : "Commands"}
                  </Link>
                </li>
                <li>
                  <Link href="/#stats" className="text-zinc-400 transition-colors hover:text-yellow-500">
                    {isArabic ? "الإحصائيات" : "Statistics"}
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-zinc-400 transition-colors hover:text-yellow-500">
                    {isArabic ? "الأسعار" : "Pricing"}
                  </Link>
                </li>
                <li>
                  <Link href="/support" className="text-zinc-400 transition-colors hover:text-yellow-500">
                    {isArabic ? "الدعم الفني" : "Support"}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold">{isArabic ? "الميزات" : "Features"}</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/#features" className="text-zinc-400 transition-colors hover:text-yellow-500">
                    {isArabic ? "نظام الحماية" : "Protection System"}
                  </Link>
                </li>
                <li>
                  <Link href="/#features" className="text-zinc-400 transition-colors hover:text-yellow-500">
                    {isArabic ? "نظام الموسيقى" : "Music System"}
                  </Link>
                </li>
                <li>
                  <Link href="/#features" className="text-zinc-400 transition-colors hover:text-yellow-500">
                    {isArabic ? "نظام التذاكر" : "Ticket System"}
                  </Link>
                </li>
                <li>
                  <Link href="/#features" className="text-zinc-400 transition-colors hover:text-yellow-500">
                    {isArabic ? "الأوامر المخصصة" : "Custom Commands"}
                  </Link>
                </li>
                <li>
                  <Link href="/#features" className="text-zinc-400 transition-colors hover:text-yellow-500">
                    {isArabic ? "نظام المستويات" : "Leveling System"}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-lg font-semibold">{isArabic ? "تواصل معنا" : "Contact Us"}</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-zinc-400">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>support@discordbot.com</span>
                </li>
                <li className="flex items-center gap-2 text-zinc-400">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <Link href="/support" className="hover:text-yellow-500">
                    {isArabic ? "مركز المساعدة" : "Help Center"}
                  </Link>
                </li>
                <li className="flex items-center gap-2 text-zinc-400">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
                    />
                  </svg>
                  <Link href="/support" className="hover:text-yellow-500">
                    {isArabic ? "انضم إلى سيرفر الدعم" : "Join Support Server"}
                  </Link>
                </li>
                <li className="flex items-center gap-2 text-zinc-400">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <Link href="/privacy" className="hover:text-yellow-500">
                    {isArabic ? "سياسة الخصوصية" : "Privacy Policy"}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-zinc-800 pt-8 text-center text-sm text-zinc-500">
            <p>
              © {new Date().getFullYear()}{" "}
              {isArabic ? "بوت ديسكورد. جميع الحقوق محفوظة." : "Discord Bot. All rights reserved."}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
