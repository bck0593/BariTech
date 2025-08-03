"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Camera, Heart, Calendar, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function DiaryPage() {
  const router = useRouter()
  const [selectedDate, setSelectedDate] = useState("2024-08-12")

  const diaryEntries = [
    {
      date: "2024-08-12",
      photos: [
        "/placeholder.svg?height=200&width=200",
        "/placeholder.svg?height=200&width=200",
        "/placeholder.svg?height=200&width=200",
      ],
      activities: {
        meal: { status: "完食", time: "9:30", note: "いつも通り元気よく完食しました" },
        exercise: { status: "45分", time: "10:00-12:00", note: "他のワンちゃんと楽しく遊びました" },
        rest: { status: "良好", time: "13:00-15:00", note: "ぐっすりお昼寝していました" },
        health: { status: "正常", time: "16:00", note: "体温・心拍数ともに正常値です" },
      },
      staffNote:
        "今日もとても元気で、他のワンちゃんたちとも仲良く過ごしていました。新しいおもちゃにも興味を示して、楽しそうに遊んでいる姿が印象的でした。",
      staff: "山田スタッフ",
    },
    {
      date: "2024-08-10",
      photos: ["/placeholder.svg?height=200&width=200", "/placeholder.svg?height=200&width=200"],
      activities: {
        meal: { status: "完食", time: "10:15", note: "ドッグラン前の軽食" },
        exercise: { status: "60分", time: "10:30-11:30", note: "広いエリアで自由に走り回りました" },
        rest: { status: "良好", time: "11:30-12:00", note: "運動後の休憩" },
        health: { status: "正常", time: "12:00", note: "運動後の健康チェック完了" },
      },
      staffNote: "ドッグランでは他のワンちゃんと追いかけっこをして、とても楽しそうでした。",
      staff: "佐藤スタッフ",
    },
  ]

  const currentEntry = diaryEntries.find((entry) => entry.date === selectedDate) || diaryEntries[0]

  const activityIcons = {
    meal: "🍽️",
    exercise: "🏃",
    rest: "😴",
    health: "🏥",
  }

  const activityNames = {
    meal: "食事",
    exercise: "運動",
    rest: "休息",
    health: "健康チェック",
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-yellow-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-blue-100">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center space-x-3">
            <button onClick={() => router.push("/")}>
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h1 className="text-lg font-semibold text-gray-800">保育園日記</h1>
              <p className="text-sm text-gray-600">ポチくんの記録</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Date Selection */}
        <Card className="border-yellow-200 bg-white shadow-sm">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-gray-800">日付を選択</h3>
              <Calendar className="w-4 h-4 text-yellow-600" />
            </div>
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {diaryEntries.map((entry) => {
                const date = new Date(entry.date)
                const isSelected = selectedDate === entry.date
                return (
                  <button
                    key={entry.date}
                    onClick={() => setSelectedDate(entry.date)}
                    className={`flex-shrink-0 p-3 rounded-lg text-center transition-colors ${
                      isSelected ? "bg-yellow-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-yellow-100"
                    }`}
                  >
                    <div className="text-xs font-medium">
                      {date.getMonth() + 1}/{date.getDate()}
                    </div>
                    <div className="text-xs">{["日", "月", "火", "水", "木", "金", "土"][date.getDay()]}</div>
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Photo Gallery */}
        <Card className="border-blue-200 bg-white shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-blue-800 flex items-center">
              <Camera className="w-4 h-4 mr-2" />
              今日の写真
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {currentEntry.photos.map((photo, index) => (
                <div key={index} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={photo || "/placeholder.svg"}
                    alt={`ポチくんの写真 ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-3 border-blue-300 bg-transparent">
              すべての写真を見る
            </Button>
          </CardContent>
        </Card>

        {/* Activity Summary */}
        <Card className="border-yellow-200 bg-white shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-yellow-800 flex items-center">
              <Heart className="w-4 h-4 mr-2" />
              活動記録
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(currentEntry.activities).map(([key, activity]) => (
                <div key={key} className="p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-lg">{activityIcons[key as keyof typeof activityIcons]}</span>
                    <span className="font-medium text-sm text-gray-800">
                      {activityNames[key as keyof typeof activityNames]}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">状態:</span>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs">
                        {activity.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">時間:</span>
                      <span className="text-xs font-medium">{activity.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Detailed Activity Log */}
        <Card className="border-blue-200 bg-white shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-blue-800">詳細記録</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(currentEntry.activities).map(([key, activity]) => (
                <div key={key} className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <span className="text-sm">{activityIcons[key as keyof typeof activityIcons]}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-sm text-gray-800">
                        {activityNames[key as keyof typeof activityNames]}
                      </h4>
                      <span className="text-xs text-gray-500">{activity.time}</span>
                    </div>
                    <p className="text-xs text-gray-600">{activity.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Staff Note */}
        <Card className="border-yellow-200 bg-yellow-50">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-yellow-800">スタッフからのメッセージ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <p className="text-sm text-gray-700 leading-relaxed">{currentEntry.staffNote}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Avatar className="w-6 h-6">
                    <AvatarFallback className="bg-yellow-100 text-yellow-700 text-xs">
                      {currentEntry.staff.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium text-yellow-800">{currentEntry.staff}</span>
                </div>
                <span className="text-xs text-gray-500">{new Date(selectedDate).toLocaleDateString("ja-JP")}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Health Trends */}
        <Card className="border-blue-200 bg-white shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-blue-800 flex items-center justify-between">
              健康トレンド
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="space-y-1">
                <div className="text-lg font-bold text-blue-600">7日</div>
                <div className="text-xs text-gray-600">連続健康</div>
              </div>
              <div className="space-y-1">
                <div className="text-lg font-bold text-yellow-600">4.2時間</div>
                <div className="text-xs text-gray-600">平均運動時間</div>
              </div>
              <div className="space-y-1">
                <div className="text-lg font-bold text-blue-600">100%</div>
                <div className="text-xs text-gray-600">食事完食率</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-md mx-auto px-4 py-2">
          <div className="flex justify-around">
            <button onClick={() => router.push("/")} className="flex flex-col items-center py-2 px-3 text-gray-400">
              <div className="w-5 h-5 mb-1">🏠</div>
              <span className="text-xs">ホーム</span>
            </button>
            <button
              onClick={() => router.push("/booking")}
              className="flex flex-col items-center py-2 px-3 text-gray-400"
            >
              <div className="w-5 h-5 mb-1">📅</div>
              <span className="text-xs">予約</span>
            </button>
            <button
              onClick={() => router.push("/checkin")}
              className="flex flex-col items-center py-2 px-3 text-gray-400"
            >
              <div className="w-5 h-5 mb-1">📱</div>
              <span className="text-xs">チェックイン</span>
            </button>
            <button
              onClick={() => router.push("/diary")}
              className="flex flex-col items-center py-2 px-3 text-blue-600"
            >
              <Camera className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">記録</span>
            </button>
            <button
              onClick={() => router.push("/events")}
              className="flex flex-col items-center py-2 px-3 text-gray-400"
            >
              <div className="w-5 h-5 mb-1">❤️</div>
              <span className="text-xs">イベント</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  )
}
