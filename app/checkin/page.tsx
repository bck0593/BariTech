"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, QrCode, CheckCircle, Clock, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function CheckinPage() {
  const router = useRouter()
  const [isCheckedIn, setIsCheckedIn] = useState(false)
  const [showQR, setShowQR] = useState(false)

  const checkInHistory = [
    {
      date: "8月12日（月）",
      service: "犬の保育園",
      checkIn: "9:05",
      checkOut: "17:10",
      status: "completed",
    },
    {
      date: "8月10日（土）",
      service: "ドッグラン利用",
      checkIn: "10:15",
      checkOut: "11:20",
      status: "completed",
    },
    {
      date: "8月8日（木）",
      service: "犬の保育園",
      checkIn: "9:00",
      checkOut: "17:05",
      status: "completed",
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
            <h1 className="text-lg font-semibold text-gray-800">QRチェックイン</h1>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Current Status */}
        <Card className="border-blue-200 bg-white shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-blue-800 flex items-center">
              <CheckCircle className="w-4 h-4 mr-2" />
              本日の利用状況
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src="/placeholder.svg?height=64&width=64" />
                <AvatarFallback>🐕</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">ポチくん</h3>
                <p className="text-sm text-gray-600 mb-2">犬の保育園（1日コース）</p>
                <div className="flex items-center space-x-2">
                  {isCheckedIn ? (
                    <Badge className="bg-blue-600 text-white">チェックイン済み 9:05</Badge>
                  ) : (
                    <Badge variant="outline" className="border-yellow-300 text-yellow-700">
                      チェックイン待ち
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* QR Code Section */}
        <Card className="border-yellow-200 bg-gradient-to-r from-yellow-50 to-yellow-100">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-yellow-800 flex items-center">
              <QrCode className="w-4 h-4 mr-2" />
              QRコード
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!showQR ? (
              <div className="text-center space-y-4">
                <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center mx-auto shadow-sm">
                  <QrCode className="w-16 h-16 text-gray-400" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-800 mb-1">チェックイン用QRコード</h3>
                  <p className="text-sm text-gray-600 mb-4">スタッフにQRコードを見せてチェックインしてください</p>
                  <Button onClick={() => setShowQR(true)} className="bg-yellow-600 hover:bg-yellow-700 text-white">
                    QRコードを表示
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <div className="w-48 h-48 bg-white rounded-lg flex items-center justify-center mx-auto shadow-lg">
                  <img src="/placeholder.svg?height=180&width=180" alt="QRコード" className="w-40 h-40" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-800 mb-1">田中 太郎 - ポチくん</h3>
                  <p className="text-sm text-gray-600 mb-2">犬の保育園（1日コース）</p>
                  <p className="text-xs text-gray-500 mb-4">このQRコードをスタッフに見せてください</p>
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => {
                        setIsCheckedIn(true)
                        setShowQR(false)
                      }}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      チェックイン完了
                    </Button>
                    <Button onClick={() => setShowQR(false)} variant="outline" className="flex-1">
                      閉じる
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Today's Schedule */}
        <Card className="border-blue-200 bg-white shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-blue-800 flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              本日のスケジュール
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm">🏠</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">チェックイン</p>
                    <p className="text-xs text-gray-600">9:00 - 9:30</p>
                  </div>
                </div>
                {isCheckedIn && <CheckCircle className="w-5 h-5 text-blue-600" />}
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-sm">🍽️</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">朝食・健康チェック</p>
                    <p className="text-xs text-gray-600">9:30 - 10:00</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-sm">🏃</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">運動・遊び時間</p>
                    <p className="text-xs text-gray-600">10:00 - 12:00</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-sm">🏠</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">チェックアウト</p>
                    <p className="text-xs text-gray-600">17:00 - 17:30</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Check-in History */}
        <Card className="border-yellow-200 bg-white shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-yellow-800 flex items-center">
              <Camera className="w-4 h-4 mr-2" />
              利用履歴
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {checkInHistory.map((record, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-sm text-gray-800">{record.service}</h4>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs">
                        完了
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600 mb-1">{record.date}</p>
                    <p className="text-xs text-gray-500">
                      チェックイン: {record.checkIn} | チェックアウト: {record.checkOut}
                    </p>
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
              className="flex flex-col items-center py-2 px-3 text-gray-400"
            >
              <div className="w-5 h-5 mb-1">📅</div>
              <span className="text-xs">予約</span>
            </button>
            <button
              onClick={() => router.push("/checkin")}
              className="flex flex-col items-center py-2 px-3 text-blue-600"
            >
              <QrCode className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">チェックイン</span>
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
