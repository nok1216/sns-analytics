'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { dummyTrendingVideos } from '@/data/dummy';
import { formatNumber, platformLabel, countryLabel, genreLabel } from '@/lib/utils/format';
import { Globe, Eye, Sparkles } from 'lucide-react';
import { Platform, Country, Genre } from '@/lib/types';

const platformBadgeVariant: Record<Platform, 'instagram' | 'tiktok' | 'youtube'> = {
  instagram: 'instagram', tiktok: 'tiktok', youtube: 'youtube',
};

const allCountries: Country[] = ['JP', 'US', 'KR', 'CN', 'GB', 'AU'];
const allGenres: Genre[] = ['beauty', 'travel', 'food', 'education', 'camera', 'wedding', 'realestate', 'fitness', 'business', 'entertainment'];

export default function TrendsPage() {
  const [country, setCountry] = useState<Country | 'all'>('all');
  const [genre, setGenre] = useState<Genre | 'all'>('all');

  const filtered = dummyTrendingVideos.filter(v => {
    if (country !== 'all' && v.country !== country) return false;
    if (genre !== 'all' && v.genre !== genre) return false;
    return true;
  });

  return (
    <>
      <Header title="世界トレンド分析" subtitle="世界中のバズコンテンツをリアルタイムで追跡" />
      <div className="flex-1 p-6 space-y-6">
        {/* Hero */}
        <div className="bg-gradient-to-r from-violet-600 to-pink-600 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Globe className="w-5 h-5" />
            <h2 className="font-bold">世界トレンド</h2>
          </div>
          <p className="text-sm text-violet-100">今世界で最も伸びているコンテンツを分析。日本より先に世界のトレンドをキャッチして先手を打とう。</p>
        </div>

        {/* Filters */}
        <div className="space-y-3">
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-2">国でフィルター</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCountry('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${country === 'all' ? 'bg-violet-600 text-white' : 'bg-white border border-gray-200 text-gray-600'}`}
              >すべて</button>
              {allCountries.map(c => (
                <button
                  key={c}
                  onClick={() => setCountry(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${country === c ? 'bg-violet-600 text-white' : 'bg-white border border-gray-200 text-gray-600'}`}
                >{countryLabel[c]}</button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-2">ジャンルでフィルター</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setGenre('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${genre === 'all' ? 'bg-violet-600 text-white' : 'bg-white border border-gray-200 text-gray-600'}`}
              >すべて</button>
              {allGenres.map(g => (
                <button
                  key={g}
                  onClick={() => setGenre(g)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${genre === g ? 'bg-violet-600 text-white' : 'bg-white border border-gray-200 text-gray-600'}`}
                >{genreLabel[g]}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Trend Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.length > 0 ? filtered.map((video, idx) => (
            <Card key={video.id} className="overflow-hidden">
              <div className="flex">
                <div className="relative w-28 flex-shrink-0">
                  <img src={video.thumbnailUrl} className="w-full h-full object-cover" style={{ minHeight: 160 }} alt="" />
                  <div className="absolute top-2 left-2 w-6 h-6 bg-black/60 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {idx + 1}
                  </div>
                </div>
                <div className="flex-1 p-4">
                  <div className="flex flex-wrap gap-1 mb-2">
                    <Badge variant={platformBadgeVariant[video.platform]}>{platformLabel[video.platform]}</Badge>
                    <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">{countryLabel[video.country]}</span>
                    <span className="text-xs bg-violet-50 text-violet-700 px-2 py-0.5 rounded-full">{genreLabel[video.genre]}</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900 mb-1 line-clamp-2">{video.title}</p>
                  <p className="text-xs text-gray-500 mb-3">by {video.creatorName}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{formatNumber(video.views)}</span>
                  </div>
                  <div className="space-y-1">
                    {video.viralReasons.slice(0, 2).map((r, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-xs text-gray-600">
                        <Sparkles className="w-3 h-3 text-amber-500 flex-shrink-0 mt-0.5" />
                        {r}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )) : (
            <div className="col-span-2 text-center py-16 text-gray-400">
              <Globe className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p>該当するトレンドが見つかりませんでした</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
