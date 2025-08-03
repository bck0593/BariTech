"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Calendar, MapPin, Users, Heart, Star, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function EventsPage() {
  const router = useRouter()
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("all")

  const events = [
    {
      id: 1,
      title: "ユニ・チャーム協業イベント",
      subtitle: "愛犬の健康ケア体験会",
      date: "8月20日（火）",
      time: "14:00-16:00",
      location: "FC今治 里山ドッグラン",
      organizer: "ユニ・チャーム × FC今治",
      participants: 12,
      maxParticipants: 20,
      category: "health",
      description:
        "愛犬の健康管理について学び、最新のペット用品を体験できるイベントです。獣医師による健康相談も実施します。",
      features: ["無料健康チェック", "ペット用品サンプル配布", "獣医師相談", "記念撮影"],
      image: "/placeholder.svg?height=200&width=300",
      price: "無料",
      status: "registered",
    },
    {
      id: 2,
      title: "アジリティ体験会",
      subtitle: "初心者向けドッグスポーツ",
      date: "8月25日（日）",
      time: "10:00-12:00",
      location: "FC今治 里山ドッグラン",
      organizer: "FC今治",
      participants: 8,
      maxParticipants: 15,
      category: "sports",
      description: "愛犬と一緒に楽しめるアジリティに挑戦！初心者でも安心してご参加いただけます。",
      features: ["専門インストラクター指導", "器具レンタル無料", "参加証明書", "軽食付き"],
      image: "/placeholder.svg?height=200&width=300",
      price: "¥2,000",
      status: "available",
    },
    {
      id: 3,
      title: "しまなみ散歩会",
      subtitle: "愛犬と楽しむ自然散策",
      date: "8月28日（水）",
      time: "9:00-11:00",
      location: "しまなみ海道周辺",
      organizer: "今治市観光協会",
      participants: 15,
      maxParticipants: 25,
      category: "outdoor",
      description: "美しいしまなみの景色を愛犬と一緒に楽しみながら、健康的な散歩を楽しみましょう。",
      features: ["ガイド付き", "写真撮影サービス", "地元特産品お土産", "ドリンク付き"],
      image: "/placeholder.svg?height=200&width=300",
      price: "¥1,500",
      status: "available",
    },
    {
      id: 4,
      title: "ペット防災セミナー",
      subtitle: "もしもの時に備えて",
      date: "9月3日（火）",
      time: "19:00-20:30",
      location: "今治市民館",
      organizer: "今治市役所",
      participants: 5,
      maxParticipants: 30,
      category: "education",
      description: "災害時にペットを守るための知識と準備について学びます。防災グッズの紹介も行います。",
      features: ["防災グッズ配布", "専門家講演", "質疑応答", "資料配布"],
      image: "/placeholder.svg?height=200&width=300",
      price: "無料",
      status: "available",
    },
  ]

  const categories = [
    { id: "all", name: "すべて", icon: "🏷️" },
    { id: "health", name: "健康", icon: "🏥" },
    { id: "sports", name: "スポーツ", icon: "🏃" },
    { id: "outdoor", name: "アウトドア", icon: "🌲" },
    { id: "education", name: "学習", icon: "📚" },
  ]

  const filteredEvents =
    selectedCategory === "all" ? events : events.filter((event) => event.category === selectedCategory)

  if (selectedEvent) {
    const event = events.find((e) => e.id === selectedEvent)!

    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-yellow-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-blue-100">
          <div className="max-w-md mx-auto px-4 py-4">
            <div className="flex items-center space-x-3">
              <button onClick={() => setSelectedEvent(null)}>
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <h1 className="text-lg font-semibold text-gray-800">イベント詳細</h1>
            </div>
          </div>
        </header>

        <div className="max-w-md mx-auto px-4 py-6 space-y-6">
          {/* Event Image */}
          <div className="w-full h-48 bg-gradient-to-r from-green-200 to-blue-200 rounded-lg overflow-hidden">
            <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-full object-cover" />
          </div>

          {/* Event Title */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">
                {categories.find((c) => c.id === event.category)?.name}
              </Badge>
              {event.status === "registered" && <Badge className="bg-blue-600 text-white">参加予定</Badge>}
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">{event.title}</h2>
            <p className="text-sm text-gray-600">{event.subtitle}</p>
          </div>

          {/* Event Details */}
          <Card>
            <CardContent className="pt-4 space-y-4">
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-blue-600" />
                <div>
                  <div className="font-medium">{event.date}</div>
                  <div className="text-sm text-gray-600">{event.time}</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-yellow-500" />
                <div className="font-medium">{event.location}</div>
              </div>

              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-blue-500" />
                <div>
                  <span className="font-medium">
                    {event.participants}/{event.maxParticipants}名
                  </span>
                  <span className="text-sm text-gray-600 ml-2">参加予定</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Tag className="w-5 h-5 text-yellow-500" />
                <div className="font-medium">{event.price}</div>
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">イベント内容</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">{event.description}</p>

              <div className="space-y-3">
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">特典・サービス</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {event.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-800 mb-1">主催</h4>
                  <p className="text-sm text-gray-600">{event.organizer}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Participants Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">参加予定の飼い主さん</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-2 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Avatar key={i} className="w-8 h-8">
                    <AvatarFallback className="bg-blue-100 text-blue-700 text-xs">
                      {String.fromCharCode(65 + i)}
                    </AvatarFallback>
                  </Avatar>
                ))}
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <span className="text-xs text-gray-600">+{event.participants - 5}</span>
                </div>
              </div>
              <p className="text-xs text-gray-600">同じ地域の愛犬家の皆さんが参加予定です</p>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="space-y-3 pb-20">
            {event.status === "registered" ? (
              <Button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-3">
                参加予定（キャンセル可能）
              </Button>
            ) : (
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3">参加申し込み</Button>
            )}
            <Button variant="outline" className="w-full border-gray-300 bg-transparent">
              <Heart className="w-4 h-4 mr-2" />
              お気に入りに追加
            </Button>
          </div>
        </div>
      </div>
    )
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
              <h1 className="text-lg font-semibold text-gray-800">イベント・体験会</h1>
              <p className="text-sm text-gray-600">FC今治 里山ドッグラン</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Category Filter */}
        <Card className="border-yellow-200 bg-white shadow-sm">
          <CardContent className="pt-4">
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  className={`flex-shrink-0 ${
                    selectedCategory === category.id
                      ? "bg-yellow-600 hover:bg-yellow-700"
                      : "border-yellow-200 hover:bg-yellow-50"
                  }`}
                >
                  <span className="mr-1">{category.icon}</span>
                  {category.name}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Featured Event */}
        <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-blue-800 flex items-center">
              <Star className="w-4 h-4 mr-2" />
              注目のイベント
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="cursor-pointer" onClick={() => setSelectedEvent(1)}>
              <div className="flex items-start space-x-3">
                <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <span className="text-2xl">🏥</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-1">ユニ・チャーム協業イベント</h3>
                  <p className="text-sm text-gray-600 mb-2">愛犬の健康ケア体験会</p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <Calendar className="w-3 h-3" />
                    <span>8/20（火）14:00-16:00</span>
                  </div>
                  <Badge className="mt-2 bg-blue-600 text-white text-xs">参加予定</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Events List */}
        <div className="space-y-4 pb-20">
          {filteredEvents.map((event) => (
            <Card
              key={event.id}
              className="cursor-pointer hover:shadow-md transition-shadow border-gray-200"
              onClick={() => setSelectedEvent(event.id)}
            >
              <CardContent className="pt-4">
                <div className="flex items-start space-x-3">
                  <div className="w-20 h-16 bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={event.image || "/placeholder.svg"}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-800 text-sm mb-1">{event.title}</h3>
                        <p className="text-xs text-gray-600">{event.subtitle}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-800">{event.date}</div>
                        <div className="text-xs text-gray-600">{event.time}</div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center text-xs text-gray-600">
                        <MapPin className="w-3 h-3 mr-1" />
                        {event.location}
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-xs text-gray-600">
                          <Users className="w-3 h-3 mr-1" />
                          {event.participants}/{event.maxParticipants}名参加予定
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className="text-xs">
                            {event.price}
                          </Badge>
                          {event.status === "registered" && (
                            <Badge className="bg-blue-600 text-white text-xs">参加予定</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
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
              className="flex flex-col items-center py-2 px-3 text-gray-400"
            >
              <div className="w-5 h-5 mb-1">📷</div>
              <span className="text-xs">記録</span>
            </button>
            <button
              onClick={() => router.push("/events")}
              className="flex flex-col items-center py-2 px-3 text-blue-600"
            >
              <Heart className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">イベント</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  )
}
