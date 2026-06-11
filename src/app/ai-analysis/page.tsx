'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { dummyPosts, dummyAIAnalyses } from '@/data/dummy';
import { formatNumber, platformLabel } from '@/lib/utils/format';
import { Brain, Eye, CheckCircle, XCircle, Clock, Hash, Sparkles, ChevronRight } from 'lucide-react';
import { Platform } from '@/lib/types';

const platformBadgeVariant: Record<Platform, 'instagram' | 'tiktok' | 'youtube'> = {
  instagram: 'instagram', tiktok: 'tiktok', youtube: 'youtube',
};

export default function AIAnalysisPage() {
  const [selectedPostId, setSelectedPostId] = useState<string>(dummyPosts[0].id);
  const post = dummyPosts.find(p => p.id === selectedPostId)!;
  const analysis = dummyAIAnalyses.find(a => a.postId === selectedPostId);

  return (
    <>
      <Header title="AI分析" subtitle="投稿パフォーマンスのAI解析・改善提案" />
      <div className="flex-1 p-6 flex gap-6">
        {/* Post Selector */}
        <div className="w-64 flex-shrink-0">
          <Card className="overflow-hidden">
            <CardHeader>
              <p className="text-sm font-bold text-gray-900">投稿を選択</p>
            </CardHeader>
            <div className="divide-y divide-gray-50">
              {dummyPosts.map(p => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPostId(p.id)}
                  className={`w-full flex items-center gap-3 p-3 text-left transition-colors ${
                    selectedPostId === p.id ? 'bg-violet-50 border-r-2 border-violet-600' : 'hover:bg-gray-50'
                  }`}
                >
                  <img src={p.thumbnailUrl} className="w-10 h-14 object-cover rounded-lg flex-shrink-0" alt="" />
                  <div className="min-w-0">
                    <Badge variant={platformBadgeVariant[p.platform]} className="mb-1">{platformLabel[p.platform]}</Badge>
                    <p className="text-xs font-medium text-gray-900 line-clamp-2">{p.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{formatNumber(p.metrics.views)} 再生</p>
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Analysis Panel */}
        <div className="flex-1 space-y-4">
          {analysis ? (
            <>
              {/* Summary */}
              <Card className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center">
                    <Brain className="w-4 h-4 text-violet-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{post.title}</p>
                    <p className="text-xs text-gray-500"><Eye className="w-3 h-3 inline mr-1" />{formatNumber(post.metrics.views)} 回再生</p>
                  </div>
                  {post.isViral && <Badge variant="warning" className="ml-auto">バズ投稿</Badge>}
                </div>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                {/* Viral Reasons */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <h3 className="text-sm font-bold text-gray-900">伸びた理由</h3>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysis.viralReasons.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                          <Sparkles className="w-3 h-3 text-amber-500 mt-0.5 flex-shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Improvement Points */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-400" />
                      <h3 className="text-sm font-bold text-gray-900">改善ポイント</h3>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {analysis.improvementPoints.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                          <ChevronRight className="w-3 h-3 text-violet-500 mt-0.5 flex-shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Opening Hook */}
              <Card className="p-5 bg-gradient-to-r from-violet-50 to-pink-50 border-violet-200">
                <p className="text-xs font-bold text-violet-600 mb-1">冒頭3秒の改善案</p>
                <p className="text-sm text-gray-800">{analysis.openingIdea}</p>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                {/* Timing & Duration */}
                <Card>
                  <CardHeader><h3 className="text-sm font-bold text-gray-900">推奨設定</h3></CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />投稿時間
                      </div>
                      <span className="font-bold text-gray-900">{analysis.recommendedPostTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">推奨動画尺</span>
                      <span className="font-bold text-gray-900">{analysis.recommendedDuration}秒</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">投稿頻度</span>
                      <span className="font-bold text-violet-700 text-xs">{analysis.postingFrequency}</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Hashtags */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Hash className="w-4 h-4 text-violet-500" />
                      <h3 className="text-sm font-bold text-gray-900">ハッシュタグ案</h3>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1.5">
                      {analysis.hashtagSuggestions.map(tag => (
                        <span key={tag} className="text-xs bg-violet-50 text-violet-700 px-2 py-1 rounded-full">{tag}</span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Title Suggestions */}
              <Card>
                <CardHeader><h3 className="text-sm font-bold text-gray-900">タイトル案</h3></CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {analysis.titleSuggestions.map((t, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                        <span className="text-xs font-bold text-violet-600 w-4">A{i + 1}</span>
                        <p className="text-sm text-gray-800 flex-1">{t}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Caption */}
              <Card>
                <CardHeader><h3 className="text-sm font-bold text-gray-900">キャプション案</h3></CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-xl leading-relaxed">{analysis.captionSuggestion}</p>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="p-12 text-center">
              <Brain className="w-12 h-12 text-gray-200 mx-auto mb-4" />
              <p className="text-gray-500 text-sm">この投稿のAI分析はまだ生成されていません</p>
              <p className="text-gray-400 text-xs mt-1">Phase5のAI実装で自動生成されます</p>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
