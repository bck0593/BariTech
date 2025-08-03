"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Calendar, Clock, MapPin, User, Phone, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/page-header"
import { BottomNavigation } from "@/components/bottom-navigation"

export default function BookingDetailPage() {
  const router = useRouter()
  const [showCancelDialog, setShowCancelDialog] = useState(false)

  const bookingDetails = {
    id: "BK-2024-0815-001",
    service: "犬の保育園（1日コース）",
    date: "2024年8月15日（木）",
    time: "9:00 - 17:00",
    location: "FC今治 里山ドッグラン",
    price: "¥3,500",
    status: "confirmed",
    dog: {
      name: "ポチくん",
      breed: "ゴールデンレトリバー",
      age: "3歳",
      weight: "28kg",
      notes: "人懐っこい性格。他の犬とも仲良くできます。",
    },
    owner: {
      name: "田中 太郎",
      phone: "090-1234-5678",
      email: "tanaka@example.com",
    },
    services: ["1日お預かり", "食事提供（朝・昼・おやつ）", "運動・遊び時間", "健康チェック", "写真日記サービス"],
    notes: "初回利用のため、慣れるまで様子を見てください。",
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-amber-50">
      <PageHeader title="予約詳細" showBack={true} />

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Booking Status */}
        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-green-800 mb-1">予約確定済み</h2>
                <p className="text-sm text-green-700">予約ID: {bookingDetails.id}</p>
              </div>
              <Badge className="bg-green-600 text-white">確定</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Service Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">サービス詳細</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-blue-600" />
              <div>
                <div className="font-medium">{bookingDetails.date}</div>
                <div className="text-sm text-gray-600">{bookingDetails.time}</div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-red-500" />
              <div className="font-medium">{bookingDetails.location}</div>
            </div>

            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-purple-500" />
              <div className="font-medium">{bookingDetails.service}</div>
            </div>

            <div className="pt-2 border-t">
              <h4 className="font-medium text-gray-800 mb-2">含まれるサービス</h4>
              <div className="space-y-1">
                {bookingDetails.services.map((service, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Dog Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">ワンちゃん情報</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🐕</span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 mb-1">{bookingDetails.dog.name}</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <div>犬種: {bookingDetails.dog.breed}</div>
                  <div>年齢: {bookingDetails.dog.age}</div>
                  <div>体重: {bookingDetails.dog.weight}</div>
                </div>
                <div className="mt-2 p-2 bg-gray-50 rounded text-xs text-gray-600">
                  <strong>特記事項:</strong> {bookingDetails.dog.notes}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Owner Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">飼い主情報</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <User className="w-4 h-4 text-gray-500" />
                <span className="font-medium">{bookingDetails.owner.name}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">{bookingDetails.owner.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">{bookingDetails.owner.email}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Special Notes */}
        {bookingDetails.notes && (
          <Card className="border-amber-200 bg-amber-50">
            <CardHeader>
              <CardTitle className="text-base text-amber-800">特記事項</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-amber-700">{bookingDetails.notes}</p>
            </CardContent>
          </Card>
        )}

        {/* Price Information */}
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="pt-4">
            <div className="flex items-center justify-between">
              <span className="font-medium text-blue-800">合計料金</span>
              <span className="text-xl font-bold text-blue-600">{bookingDetails.price}</span>
            </div>
            <p className="text-xs text-blue-700 mt-1">※当日現金またはカードでお支払いください</p>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3 pb-20">
          <Button
            onClick={() => router.push("/checkin")}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3"
          >
            QRチェックイン画面へ
          </Button>

          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="border-blue-300 bg-transparent">
              予約変更
            </Button>
            <Button
              variant="outline"
              className="border-red-300 text-red-600 hover:bg-red-50 bg-transparent"
              onClick={() => setShowCancelDialog(true)}
            >
              キャンセル
            </Button>
          </div>
        </div>

        {/* Cancel Dialog */}
        {showCancelDialog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 mx-4 max-w-sm w-full">
              <h3 className="font-semibold text-gray-800 mb-2">予約をキャンセルしますか？</h3>
              <p className="text-sm text-gray-600 mb-4">
                キャンセル料が発生する場合があります。詳細は利用規約をご確認ください。
              </p>
              <div className="flex space-x-3">
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowCancelDialog(false)}>
                  戻る
                </Button>
                <Button
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                  onClick={() => {
                    setShowCancelDialog(false)
                    router.push("/booking")
                  }}
                >
                  キャンセル
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      <BottomNavigation />
    </div>
  )
}
