"use client"
import { useRouter } from "next/navigation"
import { Calendar, Camera, QrCode, Heart, Bell, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function HomePage() {
  const router = useRouter()
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-yellow-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-blue-100">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">🐕</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-blue-800">DogMATEs</h1>
                <p className="text-xs text-gray-600">FC今治 里山ドッグラン</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Bell className="w-5 h-5 text-gray-600" />
              <Avatar className="w-8 h-8">
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback className="bg-green-100 text-green-700 text-xs">田</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Welcome Section */}
        <div className="text-center">
          <h2 className="text-lg font-semibold text-gray-800 mb-1">おかえりなさい、田中さん</h2>
          <p className="text-sm text-gray-600">ポチくんと素敵な一日を過ごしましょう</p>
        </div>

        {/* Dog Profile Card */}
        <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-blue-100">
          <CardContent className="pt-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
                <img
                  src="/placeholder.svg?height=60&width=60"
                  alt="ポチくん"
                  className="w-14 h-14 rounded-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">ポチくん</h3>
                <p className="text-sm text-gray-600">ゴールデンレトリバー • 3歳</p>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs">
                    健康良好
                  </Badge>
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 text-xs">
                    保育園利用中
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Reservation */}
        <Card className="border-yellow-200 bg-white shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-yellow-800 flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              次回のご予約
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-yellow-50 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-2">犬の保育園（1日コース）</h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      8月15日（木）9:00 - 17:00
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      FC今治 里山ドッグラン
                    </div>
                  </div>
                  <div className="flex space-x-2 mt-3">
                    <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700 text-white">
                      QRチェックイン
                    </Button>
                    <Button size="sm" variant="outline" className="border-yellow-300 bg-transparent">
                      予約変更
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Card
            className="cursor-pointer hover:shadow-md transition-shadow border-blue-200"
            onClick={() => router.push("/diary")}
          >
            <CardContent className="pt-4 text-center">
              <Camera className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-medium text-sm text-gray-800">今日の保育記録</h3>
              <p className="text-xs text-gray-600 mt-1">写真と日記を確認</p>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-md transition-shadow border-purple-200"
            onClick={() => router.push("/checkin")}
          >
            <CardContent className="pt-4 text-center">
              <QrCode className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <h3 className="font-medium text-sm text-gray-800">QRチェックイン</h3>
              <p className="text-xs text-gray-600 mt-1">施設利用の記録</p>
            </CardContent>
          </Card>
        </div>

        {/* Today's Care Summary */}
        <Card className="border-blue-200 bg-white shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-blue-800 flex items-center">
              <Heart className="w-4 h-4 mr-2" />
              今日のケア状況
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-3 text-center">
              <div className="space-y-1">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-sm">🍽️</span>
                </div>
                <p className="text-xs text-gray-600">食事</p>
                <p className="text-xs font-medium text-blue-600">完食</p>
              </div>
              <div className="space-y-1">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-sm">🚶</span>
                </div>
                <p className="text-xs text-gray-600">運動</p>
                <p className="text-xs font-medium text-blue-600">45分</p>
              </div>
              <div className="space-y-1">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-sm">😴</span>
                </div>
                <p className="text-xs text-gray-600">休息</p>
                <p className="text-xs font-medium text-blue-600">良好</p>
              </div>
              <div className="space-y-1">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-sm">🏥</span>
                </div>
                <p className="text-xs text-gray-600">健康</p>
                <p className="text-xs font-medium text-blue-600">正常</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card className="border-blue-200 bg-white shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-blue-800 flex items-center justify-between">
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                近日開催イベント
              </div>
              <Button variant="ghost" size="sm" className="text-indigo-600 text-xs">
                すべて見る
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <span className="text-lg">🎾</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm text-gray-800">ユニ・チャーム協業イベント</h4>
                  <p className="text-xs text-gray-600">8/20（火）14:00 - 16:00</p>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs mt-1">
                    参加予定
                  </Badge>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <span className="text-lg">🏃</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm text-gray-800">アジリティ体験会</h4>
                  <p className="text-xs text-gray-600">8/25（日）10:00 - 12:00</p>
                  <Button size="sm" variant="outline" className="mt-1 text-xs h-6 bg-transparent">
                    参加する
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-md mx-auto px-4 py-2">
          <div className="flex justify-around">
            <button onClick={() => router.push("/")} className="flex flex-col items-center py-2 px-3 text-blue-600">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mb-1">
                <span className="text-xs">🏠</span>
              </div>
              <span className="text-xs font-medium">ホーム</span>
            </button>
            <button
              onClick={() => router.push("/booking")}
              className="flex flex-col items-center py-2 px-3 text-gray-400"
            >
              <Calendar className="w-5 h-5 mb-1" />
              <span className="text-xs">予約</span>
            </button>
            <button
              onClick={() => router.push("/checkin")}
              className="flex flex-col items-center py-2 px-3 text-gray-400"
            >
              <QrCode className="w-5 h-5 mb-1" />
              <span className="text-xs">チェックイン</span>
            </button>
            <button
              onClick={() => router.push("/diary")}
              className="flex flex-col items-center py-2 px-3 text-gray-400"
            >
              <Camera className="w-5 h-5 mb-1" />
              <span className="text-xs">記録</span>
            </button>
            <button
              onClick={() => router.push("/events")}
              className="flex flex-col items-center py-2 px-3 text-gray-400"
            >
              <Heart className="w-5 h-5 mb-1" />
              <span className="text-xs">イベント</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  )
}
