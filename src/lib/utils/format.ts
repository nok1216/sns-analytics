export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

export function formatPercent(n: number): string {
  return `${n.toFixed(1)}%`;
}

export const platformLabel: Record<string, string> = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube Shorts',
};

export const platformColor: Record<string, string> = {
  instagram: '#E1306C',
  tiktok: '#000000',
  youtube: '#FF0000',
};

export const genreLabel: Record<string, string> = {
  beauty: '美容',
  travel: '旅行',
  food: '飲食',
  education: '教育',
  camera: 'カメラ',
  wedding: 'ウェディング',
  realestate: '不動産',
  fitness: 'フィットネス',
  business: 'ビジネス',
  entertainment: 'エンタメ',
};

export const countryLabel: Record<string, string> = {
  JP: '🇯🇵 日本',
  US: '🇺🇸 アメリカ',
  KR: '🇰🇷 韓国',
  CN: '🇨🇳 中国',
  GB: '🇬🇧 イギリス',
  AU: '🇦🇺 オーストラリア',
};
