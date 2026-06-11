import { Header } from '@/components/layout/Header';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { dummyContentPlans } from '@/data/dummy';
import { formatNumber, platformLabel, genreLabel } from '@/lib/utils/format';
import { Lightbulb, List, Camera, Type, Zap, Monitor, Eye, ChevronRight } from 'lucide-react';
import { Platform } from '@/lib/types';

const platformBadgeVariant: Record<Platform, 'instagram' | 'tiktok' | 'youtube'> = {
  instagram: 'instagram', tiktok: 'tiktok', youtube: 'youtube',
};

export default function PlanningPage() {
  return (
    <>
      <Header title="AI企画生成" subtitle="競合・トレンド・過去データを元にした次の投稿企画" />
      <div className="flex-1 p-6 space-y-6">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-5 h-5" />
            <h2 className="font-bold">AIが企画を自動生成</h2>
          </div>
          <p className="text-sm text-violet-100 mb-4">競合分析・世界トレンド・あなたの過去投稿を学習し、「次にバズる企画」を提案します。</p>
          <button className="flex items-center gap-2 bg-white text-violet-600 px-4 py-2 rounded-xl text-sm font-bold hover:bg-violet-50 transition-colors">
            <Zap className="w-4 h-4" />新しい企画を生成（Phase5で実装）
          </button>
        </div>

        {/* Plan Cards */}
        {dummyContentPlans.map(plan => (
          <Card key={plan.id} className="overflow-hidden">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={platformBadgeVariant[plan.platform]}>{platformLabel[plan.platform]}</Badge>
                    <Badge>{genreLabel[plan.genre]}</Badge>
                  </div>
                  <h2 className="text-base font-bold text-gray-900">{plan.title}</h2>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <div className="flex items-center gap-1 text-violet-600">
                    <Eye className="w-3 h-3" />
                    <span className="text-xs">推定再生数</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900">{formatNumber(plan.estimatedViews)}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {/* Structure */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <List className="w-4 h-4 text-violet-500" />
                    <p className="text-xs font-bold text-gray-700">動画構成</p>
                  </div>
                  <ol className="space-y-1">
                    {plan.structure.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                        <span className="flex-shrink-0 w-4 h-4 bg-violet-100 text-violet-700 rounded-full flex items-center justify-center font-bold text-xs">{i + 1}</span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-4">
                  {/* Opening Hook */}
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-3">
                    <p className="text-xs font-bold text-amber-700 mb-1">🎬 冒頭3秒フック</p>
                    <p className="text-xs text-gray-700">{plan.openingHook}</p>
                  </div>

                  {/* CTA */}
                  <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3">
                    <p className="text-xs font-bold text-emerald-700 mb-1">📣 CTA</p>
                    <p className="text-xs text-gray-700">{plan.cta}</p>
                  </div>

                  {/* Thumbnail */}
                  <div className="bg-pink-50 border border-pink-100 rounded-xl p-3">
                    <p className="text-xs font-bold text-pink-700 mb-1">🖼️ サムネイル案</p>
                    <p className="text-xs text-gray-700">{plan.thumbnailConcept}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                {/* Shooting */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Camera className="w-4 h-4 text-violet-500" />
                    <p className="text-xs font-bold text-gray-700">撮影指示</p>
                  </div>
                  <p className="text-xs text-gray-600 bg-gray-50 p-3 rounded-xl">{plan.shootingInstructions}</p>
                </div>

                {/* Text Overlays */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Type className="w-4 h-4 text-violet-500" />
                    <p className="text-xs font-bold text-gray-700">テロップ案</p>
                  </div>
                  <div className="space-y-1">
                    {plan.textOverlays.map((t, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-700 bg-gray-50 px-3 py-1.5 rounded-lg">
                        <ChevronRight className="w-3 h-3 text-violet-400" />
                        「{t}」
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
