import { Card, CardHeader, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { dummyPosts } from '@/data/dummy';
import { formatNumber, formatPercent, platformLabel } from '@/lib/utils/format';
import { Eye, Heart, Bookmark, Flame } from 'lucide-react';
import { Platform } from '@/lib/types';

const platformBadgeVariant: Record<Platform, 'instagram' | 'tiktok' | 'youtube'> = {
  instagram: 'instagram',
  tiktok: 'tiktok',
  youtube: 'youtube',
};

export function TopPosts() {
  const sorted = [...dummyPosts].sort((a, b) => b.metrics.views - a.metrics.views).slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <h2 className="text-base font-bold text-gray-900">今月のトップ投稿</h2>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sorted.map((post, idx) => (
            <div key={post.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="text-lg font-bold text-gray-300 w-6 text-center">{idx + 1}</div>
              <img src={post.thumbnailUrl} alt={post.title} className="w-12 h-16 object-cover rounded-lg flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant={platformBadgeVariant[post.platform]}>{platformLabel[post.platform]}</Badge>
                  {post.isViral && (
                    <Badge variant="warning">
                      <Flame className="w-3 h-3 mr-0.5" />
                      バズ
                    </Badge>
                  )}
                </div>
                <p className="text-sm font-medium text-gray-900 truncate">{post.title}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{formatNumber(post.metrics.views)}</span>
                  <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{formatNumber(post.metrics.likes)}</span>
                  <span className="flex items-center gap-1"><Bookmark className="w-3 h-3" />{formatNumber(post.metrics.saves)}</span>
                  <span className="text-violet-600 font-medium">{formatPercent(post.metrics.engagementRate)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
