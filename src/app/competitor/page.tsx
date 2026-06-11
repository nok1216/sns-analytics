import { Header } from '@/components/layout/Header';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { dummyCompetitors } from '@/data/dummy';
import { formatNumber, platformLabel } from '@/lib/utils/format';
import { TrendingUp, Eye, Heart, Flame, Users, Plus } from 'lucide-react';
import { Platform } from '@/lib/types';

const platformBadgeVariant: Record<Platform, 'instagram' | 'tiktok' | 'youtube'> = {
  instagram: 'instagram', tiktok: 'tiktok', youtube: 'youtube',
};

export default function CompetitorPage() {
  return (
    <>
      <Header title="競合分析" subtitle="競合アカウントのパフォーマンスを追跡" />
      <div className="flex-1 p-6 space-y-6">
        {/* Add Competitor */}
        <div className="flex justify-end">
          <button className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm font-medium rounded-xl hover:bg-violet-700 transition-colors">
            <Plus className="w-4 h-4" />競合を追加
          </button>
        </div>

        {/* Competitor Cards */}
        <div className="grid grid-cols-1 gap-4">
          {dummyCompetitors.map((comp, idx) => (
            <Card key={comp.id}>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  {/* Rank + Avatar */}
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${
                      idx === 0 ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-500'
                    }`}>{idx + 1}</div>
                    <img src={comp.avatarUrl} className="w-12 h-12 rounded-full" alt="" />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-bold text-gray-900">{comp.displayName}</p>
                      <Badge variant={platformBadgeVariant[comp.platform]}>{platformLabel[comp.platform]}</Badge>
                    </div>
                    <p className="text-xs text-gray-500 mb-3">{comp.username}</p>

                    {/* Metrics */}
                    <div className="grid grid-cols-4 gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-1 text-gray-500 mb-0.5">
                          <Users className="w-3 h-3" />
                          <span className="text-xs">フォロワー</span>
                        </div>
                        <p className="font-bold text-gray-900">{formatNumber(comp.followersCount)}</p>
                      </div>
                      <div>
                        <div className="flex items-center gap-1 text-gray-500 mb-0.5">
                          <Eye className="w-3 h-3" />
                          <span className="text-xs">平均再生</span>
                        </div>
                        <p className="font-bold text-gray-900">{formatNumber(comp.avgViews)}</p>
                      </div>
                      <div>
                        <div className="flex items-center gap-1 text-gray-500 mb-0.5">
                          <Heart className="w-3 h-3" />
                          <span className="text-xs">平均いいね</span>
                        </div>
                        <p className="font-bold text-gray-900">{formatNumber(comp.avgLikes)}</p>
                      </div>
                      <div>
                        <div className="flex items-center gap-1 text-gray-500 mb-0.5">
                          <TrendingUp className="w-3 h-3" />
                          <span className="text-xs">月間成長率</span>
                        </div>
                        <p className="font-bold text-emerald-600">+{comp.growthRate}%</p>
                      </div>
                    </div>

                    {/* Top Themes */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {comp.topThemes.map(t => (
                        <span key={t} className="text-xs bg-violet-50 text-violet-700 px-2 py-0.5 rounded-full">{t}</span>
                      ))}
                    </div>

                    {/* Viral Post */}
                    {comp.viralPost && (
                      <div className="bg-amber-50 border border-amber-100 rounded-xl p-3">
                        <div className="flex items-center gap-1.5 mb-1">
                          <Flame className="w-3 h-3 text-amber-500" />
                          <span className="text-xs font-bold text-amber-700">急成長投稿</span>
                        </div>
                        <p className="text-sm text-gray-800 font-medium">{comp.viralPost.title}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {formatNumber(comp.viralPost.views)} 回再生 · {new Date(comp.viralPost.postedAt).toLocaleDateString('ja-JP')}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
