"use client"

import { useState } from "react"
import { ArrowLeft, Calendar, Award, TrendingUp, Target, Star, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("record")

  const achievements = [
    { id: 1, title: "はじめの一歩", description: "初回参加達成", icon: "🎉", earned: true },
    { id: 2, title: "継続は力なり", description: "3回連続参加", icon: "🔥", earned: true },
    { id: 3, title: "今治マスター", description: "5つの会場で参加", icon: "🏆", earned: false },
    { id: 4, title: "早起きチャンピオン", description: "朝のイベント10回参加", icon: "🌅", earned: false },
  ]

  const monthlyData = [
    { month: "4月", count: 1 },
    { month: "5月", count: 3 },
    { month: "6月", count: 4 },
    { month: "7月", count: 2 },
    { month: "8月", count: 2 },
  ]

  const recommendations = [
    {
      title: "瀬戸内ヨガ体験",
      date: "8月15日（木）",
      reason: "ヨガ教室によく参加されているため",
      location: "今治市民館",
    },
    {
      title: "しまなみサイクリング入門",
      date: "8月18日（日）",
      reason: "新しいアクティビティにチャレンジ",
      location: "サンライズ糸山",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-green-100">
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center space-x-3">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
            <h1 className="text-lg font-semibold text-gray-800">マイページ</h1>
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Profile Summary */}
        <Card className="bg-gradient-to-r from-green-500 to-blue-500 text-white">
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">👤</span>
              </div>
              <h2 className="text-lg font-semibold mb-1">田中 太郎さん</h2>
              <p className="text-sm opacity-90">今治市在住 • 参加開始から4ヶ月</p>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center">
                <div className="text-2xl font-bold">12</div>
                <div className="text-xs opacity-90">総参加回数</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">5</div>
                <div className="text-xs opacity-90">獲得バッジ</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">8</div>
                <div className="text-xs opacity-90">つながった仲間</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tab Navigation */}
        <div className="flex bg-white rounded-lg p-1 shadow-sm">
          <button
            onClick={() => setActiveTab("record")}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === "record" ? "bg-green-100 text-green-700" : "text-gray-600 hover:text-gray-800"
            }`}
          >
            参加記録
          </button>
          <button
            onClick={() => setActiveTab("achievements")}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === "achievements" ? "bg-green-100 text-green-700" : "text-gray-600 hover:text-gray-800"
            }`}
          >
            実績・バッジ
          </button>
          <button
            onClick={() => setActiveTab("recommendations")}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              activeTab === "recommendations" ? "bg-green-100 text-green-700" : "text-gray-600 hover:text-gray-800"
            }`}
          >
            おすすめ
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === "record" && (
          <div className="space-y-4">
            {/* Monthly Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2 text-green-600" />
                  月別参加状況
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {monthlyData.map((data) => (
                    <div key={data.month} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{data.month}</span>
                      <div className="flex items-center space-x-2 flex-1 ml-4">
                        <Progress value={(data.count / 5) * 100} className="flex-1" />
                        <span className="text-sm text-gray-600 w-8">{data.count}回</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center">
                  <Calendar className="w-4 h-4 mr-2 text-blue-600" />
                  最近の参加履歴
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { date: "8/8", event: "ゆったりヨガ教室", location: "市民館" },
                    { date: "8/5", event: "朝のラジオ体操", location: "今治城公園" },
                    { date: "8/1", event: "ウォーキング教室", location: "市民の森" },
                    { date: "7/28", event: "ストレッチ教室", location: "総合体育館" },
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <Calendar className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-sm">{activity.event}</div>
                        <div className="text-xs text-gray-600">
                          {activity.date} • {activity.location}
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        完了
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === "achievements" && (
          <div className="space-y-4">
            {/* Current Goal */}
            <Card className="border-amber-200 bg-amber-50">
              <CardHeader>
                <CardTitle className="text-base flex items-center text-amber-800">
                  <Target className="w-4 h-4 mr-2" />
                  今月の目標
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">月3回参加</span>
                    <span className="text-sm font-medium">2/3回</span>
                  </div>
                  <Progress value={66} className="h-2" />
                  <p className="text-xs text-amber-700">あと1回で目標達成です！</p>
                </div>
              </CardContent>
            </Card>

            {/* Achievements Grid */}
            <div className="grid grid-cols-2 gap-3">
              {achievements.map((achievement) => (
                <Card
                  key={achievement.id}
                  className={`${achievement.earned ? "border-green-200 bg-green-50" : "border-gray-200 bg-gray-50"}`}
                >
                  <CardContent className="pt-4 text-center">
                    <div className="text-3xl mb-2">{achievement.icon}</div>
                    <h3
                      className={`font-semibold text-sm mb-1 ${achievement.earned ? "text-green-800" : "text-gray-500"}`}
                    >
                      {achievement.title}
                    </h3>
                    <p className={`text-xs ${achievement.earned ? "text-green-600" : "text-gray-400"}`}>
                      {achievement.description}
                    </p>
                    {achievement.earned && <Badge className="mt-2 bg-green-600 text-white text-xs">獲得済み</Badge>}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === "recommendations" && (
          <div className="space-y-4">
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="text-base text-blue-800">あなたにおすすめ</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-blue-700 mb-4">
                  参加履歴から、あなたの興味に合いそうなイベントをご提案します
                </p>

                <div className="space-y-3">
                  {recommendations.map((rec, index) => (
                    <div key={index} className="bg-white rounded-lg p-3 border border-blue-200">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-sm">{rec.title}</h4>
                        <Star className="w-4 h-4 text-yellow-500" />
                      </div>
                      <div className="space-y-1 text-xs text-gray-600">
                        <div className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {rec.date}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {rec.location}
                        </div>
                      </div>
                      <p className="text-xs text-blue-600 mt-2 italic">{rec.reason}</p>
                      <Button size="sm" className="w-full mt-3 bg-blue-600 hover:bg-blue-700">
                        詳細を見る
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Community Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">コミュニティ情報</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span className="text-sm">今治市の参加者数</span>
                    <span className="font-semibold">234名</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span className="text-sm">今月開催イベント</span>
                    <span className="font-semibold">18件</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span className="text-sm">あなたの参加率</span>
                    <span className="font-semibold text-green-600">上位25%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="max-w-md mx-auto px-4 py-2">
          <div className="flex justify-around">
            <button className="flex flex-col items-center py-2 px-3 text-gray-400">
              <div className="w-5 h-5 mb-1">🏠</div>
              <span className="text-xs">ホーム</span>
            </button>
            <button className="flex flex-col items-center py-2 px-3 text-gray-400">
              <Calendar className="w-5 h-5 mb-1" />
              <span className="text-xs">イベント</span>
            </button>
            <button className="flex flex-col items-center py-2 px-3 text-green-600">
              <Award className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">記録</span>
            </button>
            <button className="flex flex-col items-center py-2 px-3 text-gray-400">
              <div className="w-5 h-5 mb-1">👥</div>
              <span className="text-xs">仲間</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  )
}
