"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Calendar, Clock, Dog } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function BookingPage() {
  const router = useRouter()
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)

  const services = [
    {
      id: "daycare",
      name: "犬の保育園（1日コース）",
      price: "¥3,500",
      duration: "9:00 - 17:00",
      description: "専門スタッフによる1日お預かりサービス",
      features: ["食事提供", "運動・遊び", "健康チェック", "写真日記"],
      icon: "🏫",
    },
    {
      id: "halfday",
      name: "犬の保育園（半日コース）",
      price: "¥2,000",
      duration: "9:00 - 13:00 または 13:00 - 17:00",
      description: "半日お預かりサービス",
      features: ["軽食提供", "運動・遊び", "健康チェック"],
      icon: "🕐",
    },
    {
      id: "dogrun",
      name: "ドッグラン利用",
      price: "¥800",
      duration: "1時間",
      description: "里山の自然豊かなドッグランで自由に遊べます",
      features: ["広々とした敷地", "小型犬エリア", "水飲み場完備"],
      icon: "🏃",
    },
  ]

  const timeSlots = ["9:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"]

  const upcomingBookings = [
    {
      service: "犬の保育園（1日コース）",
      date: "8月15日（木）",
      time: "9:00 - 17:00",
      status: "confirmed",
    },
    {
      service: "ドッグラン利用",
      date: "8月18日（日）",
      time: "10:00 - 11:00",
      status: "confirmed",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-yellow-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-blue-100">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center space-x-3">
            <button onClick={() => router.push("/")}>
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-lg font-semibold text-gray-800">予約・サービス</h1>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Dog Selection */}
        <Card className="border-blue-200 bg-white shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-blue-800 flex items-center">
              <Dog className="w-4 h-4 mr-2" />
              ワンちゃん選択
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border-2 border-blue-200">
              <Avatar className="w-12 h-12">
                <AvatarImage src="/placeholder.svg?height=48&width=48" />
                <AvatarFallback>🐕</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-medium text-gray-800">ポチくん</h3>
                <p className="text-sm text-gray-600">ゴールデンレトリバー • 3歳</p>
              </div>
              <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Service Selection */}
        <Card className="border-yellow-200 bg-white shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-yellow-800">サービス選択</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {services.map((service) => (
                <div
                  key={service.id}
                  onClick={() => setSelectedService(service.id)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedService === service.id
                      ? "border-yellow-500 bg-yellow-50"
                      : "border-gray-200 hover:border-yellow-300"
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="text-2xl">{service.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-medium text-gray-800">{service.name}</h3>
                        <span className="font-bold text-yellow-600">{service.price}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                      <div className="flex items-center text-xs text-gray-500 mb-2">
                        <Clock className="w-3 h-3 mr-1" />
                        {service.duration}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {service.features.map((feature, index) => (
                          <Badge key={index} variant="secondary" className="text-xs bg-gray-100">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Date & Time Selection */}
        {selectedService && (
          <Card className="border-blue-200 bg-white shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base text-blue-800">日時選択</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Date Selection */}
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">日付</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {["8/15", "8/16", "8/17", "8/18", "8/19", "8/20", "8/21", "8/22"].map((date) => (
                      <button
                        key={date}
                        onClick={() => setSelectedDate(date)}
                        className={`p-2 rounded-lg text-sm font-medium transition-colors ${
                          selectedDate === date
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-blue-100"
                        }`}
                      >
                        {date}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Selection */}
                {selectedDate && selectedService === "dogrun" && (
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">時間</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`p-2 rounded-lg text-sm font-medium transition-colors ${
                            selectedTime === time
                              ? "bg-blue-600 text-white"
                              : "bg-gray-100 text-gray-700 hover:bg-blue-100"
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Booking Confirmation */}
        {selectedService && selectedDate && (selectedService !== "dogrun" || selectedTime) && (
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="pt-4">
              <div className="space-y-3">
                <h3 className="font-semibold text-blue-800">予約内容確認</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>サービス:</span>
                    <span className="font-medium">{services.find((s) => s.id === selectedService)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>日付:</span>
                    <span className="font-medium">{selectedDate}</span>
                  </div>
                  {selectedTime && (
                    <div className="flex justify-between">
                      <span>時間:</span>
                      <span className="font-medium">{selectedTime}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>料金:</span>
                    <span className="font-bold text-blue-600">
                      {services.find((s) => s.id === selectedService)?.price}
                    </span>
                  </div>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">予約を確定する</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Upcoming Bookings */}
        <Card className="border-yellow-200 bg-white shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-yellow-800 flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              予約一覧
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingBookings.map((booking, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800 text-sm">{booking.service}</h4>
                    <p className="text-xs text-gray-600">
                      {booking.date} • {booking.time}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs">
                      確定済み
                    </Badge>
                    <Button size="sm" variant="outline" className="text-xs h-6 bg-transparent">
                      変更
                    </Button>
                  </div>
                </div>
              ))}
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
              className="flex flex-col items-center py-2 px-3 text-blue-600"
            >
              <Calendar className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">予約</span>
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
