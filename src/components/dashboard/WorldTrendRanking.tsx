import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { dummyTrendingVideos } from '@/data/dummy';
import { formatNumber, countryLabel, genreLabel, platformLabel } from '@/lib/utils/format';
import { Eye, TrendingUp } from 'lucide-react';
import { Platform } from '@/lib/types';

const platformBadgeVariant: Record<Platform, 'instagram' | 'tiktok' | 'youtube'> = {
  instagram: 'instagram',
  tiktok: 'tiktok',
  youtube: 'youtube',
};

export function WorldTrendRanking() {
  const videos = dummyTrendingVideos.slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-violet-600" />
          <h2 className="text-base font-bold text-gray-900">世界トレンドランキング</h2>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {videos.map((video, idx) => (
            <div key={video.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="text-lg font-bold text-gray-300 w-6 text-center">{idx + 1}</div>
              <img src={video.thumbnailUrl} alt={video.title} className="w-12 h-16 object-cover rounded-lg flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                  <Badge variant={platformBadgeVariant[video.platform]}>{platformLabel[video.platform]}</Badge>
                  <span className="text-xs">{countryLabel[video.country]}</span>
                  <Badge>{genreLabel[video.genre]}</Badge>
                </div>
                <p className="text-sm font-medium text-gray-900 truncate">{video.title}</p>
                <div className="flex items-center gap-1 mt-1 text-xs text-gray-500">
                  <Eye className="w-3 h-3" />
                  {formatNumber(video.views)} 回再生
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
