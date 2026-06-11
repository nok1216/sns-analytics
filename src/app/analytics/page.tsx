'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { dummyPosts, dummyAccounts } from '@/data/dummy';
import { formatNumber, formatPercent, platformLabel } from '@/lib/utils/format';
import { Eye, Heart, Bookmark, Share2, MessageCircle, TrendingUp, Flame } from 'lucide-react';
import { Platform } from '@/lib/types';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';

type PlatformFilter = Platform | 'all';
const platformBadgeVariant: Record<Platform, 'instagram' | 'tiktok' | 'youtube'> = {
  instagram: 'instagram', tiktok: 'tiktok', youtube: 'youtube',
};

export default function AnalyticsPage() {
  const [filter, setFilter] = useState<PlatformFilter>('all');

  const filtered = filter === 'all' ? dummyPosts : dummyPosts.filter(p => p.platform === filter);

  const engChart = filtered.slice(0, 6).map(p => ({
    name: p.title.slice(0, 10) + '…',
    エンゲージメント率: p.metrics.engagementRate,
    視聴維持率: p.metrics.retentionRate,
  }));

  return (
    <>
      <Header title="アカウント分析" subtitle="各プラットフォームのパフォーマンス" />
      <div className="flex-1 p-6 space-y-6">
        {/* Account Cards */}
        <div className="grid grid-cols-3 gap-4">
          {dummyAccounts.map(acc => (
            <Card key={acc.id} className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <img src={acc.avatarUrl} className="w-10 h-10 rounded-full" alt="" />
                <div>
                  <p className="font-semibold text-sm text-gray-900">{acc.displayName}</p>
                  <p className="text-xs text-gray-500">{acc.username}</p>
                </div>
                <Badge variant={platformBadgeVariant[acc.platform]} className="ml-auto">
                  {platformLabel[acc.platform]}
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-lg font-bold text-gray-900">{formatNumber(acc.followersCount)}</p>
                  <p className="text-xs text-gray-500">フォロワー</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-gray-900">{acc.postsCount}</p>
                  <p className="text-xs text-gray-500">投稿数</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-emerald-600">連携済</p>
                  <p className="text-xs text-gray-500">ステータス</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Filter */}
        <div className="flex gap-2">
          {(['all', 'instagram', 'tiktok', 'youtube'] as const).map(p => (
            <button
              key={p}
              onClick={() => setFilter(p)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                filter === p ? 'bg-violet-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {p === 'all' ? 'すべて' : platformLabel[p]}
            </button>
          ))}
        </div>

        {/* Engagement Chart */}
        <Card>
          <CardHeader>
            <h2 className="text-base font-bold text-gray-900">エンゲージメント率 ・ 視聴維持率</h2>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={engChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="エンゲージメント率" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                <Bar dataKey="視聴維持率" fill="#ec4899" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Post List */}
        <Card>
          <CardHeader>
            <h2 className="text-base font-bold text-gray-900">投稿一覧</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filtered.map(post => (
                <div key={post.id} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors">
                  <img src={post.thumbnailUrl} className="w-14 h-20 object-cover rounded-lg flex-shrink-0" alt="" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant={platformBadgeVariant[post.platform]}>{platformLabel[post.platform]}</Badge>
                      {post.isViral && <Badge variant="warning"><Flame className="w-3 h-3 mr-0.5" />バズ</Badge>}
                      <span className="text-xs text-gray-400 ml-auto">{new Date(post.postedAt).toLocaleDateString('ja-JP')}</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900 mb-2">{post.title}</p>
                    <div className="grid grid-cols-5 gap-2">
                      {[
                        { icon: Eye, label: '再生', val: post.metrics.views },
                        { icon: Heart, label: 'いいね', val: post.metrics.likes },
                        { icon: Bookmark, label: '保存', val: post.metrics.saves },
                        { icon: MessageCircle, label: 'コメント', val: post.metrics.comments },
                        { icon: Share2, label: 'シェア', val: post.metrics.shares },
                      ].map(({ icon: Icon, label, val }) => (
                        <div key={label} className="text-center">
                          <div className="flex items-center justify-center gap-1 text-gray-500">
                            <Icon className="w-3 h-3" />
                            <span className="text-xs font-semibold text-gray-700">{formatNumber(val)}</span>
                          </div>
                          <p className="text-xs text-gray-400">{label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="flex items-center gap-1 justify-end text-violet-600 mb-1">
                      <TrendingUp className="w-3 h-3" />
                      <span className="text-sm font-bold">{formatPercent(post.metrics.engagementRate)}</span>
                    </div>
                    <p className="text-xs text-gray-400">EG率</p>
                    <p className="text-sm font-bold text-gray-700 mt-1">{post.metrics.retentionRate}%</p>
                    <p className="text-xs text-gray-400">維持率</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
