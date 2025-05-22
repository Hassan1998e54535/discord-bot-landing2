"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Bot, ChevronRight, Music, Shield, Ticket, Gamepad2 } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export default function CommandDemo() {
  const [activeCommand, setActiveCommand] = useState("help")
  const { isArabic } = useLanguage()

  const commands = {
    help: {
      name: isArabic ? "!مساعدة" : "!help",
      description: isArabic ? "عرض قائمة الأوامر المتاحة" : "Display a list of available commands",
      output: [
        { name: isArabic ? "!مساعدة" : "!help", desc: isArabic ? "عرض هذه القائمة" : "Show this list" },
        { name: isArabic ? "!حماية" : "!protection", desc: isArabic ? "إعدادات الحماية" : "Protection settings" },
        { name: isArabic ? "!موسيقى" : "!music", desc: isArabic ? "تشغيل الموسيقى" : "Play music" },
        { name: isArabic ? "!تذكرة" : "!ticket", desc: isArabic ? "إنشاء تذكرة دعم" : "Create a support ticket" },
        { name: isArabic ? "!العاب" : "!games", desc: isArabic ? "قائمة الألعاب المتاحة" : "List of available games" },
      ],
      icon: Bot,
    },
    music: {
      name: isArabic ? "!موسيقى" : "!music",
      description: isArabic ? "تشغيل الموسيقى في القناة الصوتية" : "Play music in the voice channel",
      output: [
        { name: isArabic ? "!موسيقى تشغيل" : "!music play", desc: isArabic ? "تشغيل أغنية" : "Play a song" },
        { name: isArabic ? "!موسيقى إيقاف" : "!music stop", desc: isArabic ? "إيقاف الموسيقى" : "Stop the music" },
        {
          name: isArabic ? "!موسيقى تخطي" : "!music skip",
          desc: isArabic ? "تخطي الأغنية الحالية" : "Skip current song",
        },
        { name: isArabic ? "!موسيقى قائمة" : "!music queue", desc: isArabic ? "عرض قائمة الانتظار" : "Show queue" },
        { name: isArabic ? "!موسيقى صوت" : "!music volume", desc: isArabic ? "ضبط مستوى الصوت" : "Adjust volume" },
      ],
      icon: Music,
    },
    protection: {
      name: isArabic ? "!حماية" : "!protection",
      description: isArabic ? "إدارة إعدادات الحماية للسيرفر" : "Manage server protection settings",
      output: [
        {
          name: isArabic ? "!حماية تفعيل" : "!protection enable",
          desc: isArabic ? "تفعيل الحماية" : "Enable protection",
        },
        {
          name: isArabic ? "!حماية تعطيل" : "!protection disable",
          desc: isArabic ? "تعطيل الحماية" : "Disable protection",
        },
        {
          name: isArabic ? "!حماية مستوى" : "!protection level",
          desc: isArabic ? "ضبط مستوى الحماية" : "Set protection level",
        },
        {
          name: isArabic ? "!حماية سجل" : "!protection logs",
          desc: isArabic ? "عرض سجلات الحماية" : "View protection logs",
        },
        {
          name: isArabic ? "!حماية تقرير" : "!protection report",
          desc: isArabic ? "إنشاء تقرير حماية" : "Generate protection report",
        },
      ],
      icon: Shield,
    },
    ticket: {
      name: isArabic ? "!تذكرة" : "!ticket",
      description: isArabic ? "إدارة نظام التذاكر" : "Manage the ticket system",
      output: [
        {
          name: isArabic ? "!تذكرة إنشاء" : "!ticket create",
          desc: isArabic ? "إنشاء تذكرة جديدة" : "Create a new ticket",
        },
        {
          name: isArabic ? "!تذكرة إغلاق" : "!ticket close",
          desc: isArabic ? "إغلاق التذكرة الحالية" : "Close current ticket",
        },
        {
          name: isArabic ? "!تذكرة إضافة" : "!ticket add",
          desc: isArabic ? "إضافة عضو إلى التذكرة" : "Add member to ticket",
        },
        {
          name: isArabic ? "!تذكرة إزالة" : "!ticket remove",
          desc: isArabic ? "إزالة عضو من التذكرة" : "Remove member from ticket",
        },
        {
          name: isArabic ? "!تذكرة قائمة" : "!ticket list",
          desc: isArabic ? "عرض التذاكر النشطة" : "List active tickets",
        },
      ],
      icon: Ticket,
    },
    games: {
      name: isArabic ? "!العاب" : "!games",
      description: isArabic ? "الألعاب المتاحة في البوت" : "Games available in the bot",
      output: [
        {
          name: isArabic ? "!العاب حجر-ورقة-مقص" : "!games rps",
          desc: isArabic ? "لعبة حجر ورقة مقص" : "Rock Paper Scissors game",
        },
        {
          name: isArabic ? "!العاب احزر" : "!games guess",
          desc: isArabic ? "لعبة تخمين الكلمة" : "Word guessing game",
        },
        { name: isArabic ? "!العاب تريفيا" : "!games trivia", desc: isArabic ? "لعبة أسئلة عامة" : "Trivia game" },
        { name: isArabic ? "!العاب اكس-او" : "!games ttt", desc: isArabic ? "لعبة اكس او" : "Tic Tac Toe game" },
        { name: isArabic ? "!العاب قائمة" : "!games list", desc: isArabic ? "عرض قائمة الألعاب" : "Show games list" },
      ],
      icon: Gamepad2,
    },
  }

  const commandList = ["help", "music", "protection", "ticket", "games"]
  const activeCommandData = commands[activeCommand as keyof typeof commands]

  return (
    <div className="overflow-hidden rounded-lg border border-zinc-800 bg-[#13131a]">
      <div className="grid md:grid-cols-5">
        <div className="border-b border-zinc-800 md:border-b-0 md:border-r">
          <div className="p-4">
            <h3 className="mb-2 text-sm font-medium text-zinc-400">{isArabic ? "قائمة الأوامر" : "Command List"}</h3>
          </div>
          <div className="divide-y divide-zinc-800">
            {commandList.map((cmd) => {
              const CommandIcon = commands[cmd as keyof typeof commands].icon
              return (
                <button
                  key={cmd}
                  className={`flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-zinc-800/50 ${
                    activeCommand === cmd ? "bg-yellow-500/10 text-yellow-500" : "text-zinc-400"
                  }`}
                  onClick={() => setActiveCommand(cmd)}
                >
                  <div className="flex items-center gap-3">
                    <CommandIcon className="h-5 w-5" />
                    <span>{commands[cmd as keyof typeof commands].name}</span>
                  </div>
                  <ChevronRight className="h-4 w-4" />
                </button>
              )
            })}
          </div>
        </div>

        <div className="col-span-4 flex flex-col">
          <div className="border-b border-zinc-800 p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-yellow-500">{activeCommandData.name}</h3>
                <p className="text-sm text-zinc-400">{activeCommandData.description}</p>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-500">
                <activeCommandData.icon className="h-4 w-4" />
              </div>
            </div>
          </div>
          <div className="flex-1 p-4">
            <div className="rounded-md bg-[#0a0a0c] p-4">
              <div className="mb-2 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-red-500"></div>
                <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
              </div>
              <div className="font-mono text-sm">
                <div className="mb-2 flex items-center gap-2">
                  <span className="text-green-500">{isArabic ? "مستخدم@سيرفر" : "user@server"}</span>
                  <span className="text-zinc-400">~$</span>
                  <span className="text-yellow-500">{activeCommandData.name}</span>
                </div>
                <motion.div
                  key={activeCommand}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="mt-4 space-y-2"
                >
                  {activeCommandData.output.map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <span className="text-yellow-500">{item.name}</span>
                      <span className="text-zinc-400">-</span>
                      <span className="text-zinc-300">{item.desc}</span>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
