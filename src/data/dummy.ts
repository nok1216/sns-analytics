import {
  SocialAccount,
  Post,
  FollowerDataPoint,
  AIAnalysis,
  Competitor,
  TrendingVideo,
  ContentPlan,
  CalendarEntry,
  DashboardSummary,
} from '@/lib/types';

// ============================================================
// Accounts
// ============================================================

export const dummyAccounts: SocialAccount[] = [
  {
    id: 'acc-ig-1',
    platform: 'instagram',
    username: '@your_account',
    displayName: 'あなたのアカウント',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=instagram',
    followersCount: 12400,
    followingCount: 380,
    postsCount: 142,
    connectedAt: '2024-01-15',
  },
  {
    id: 'acc-tt-1',
    platform: 'tiktok',
    username: '@your_tiktok',
    displayName: 'あなたのTikTok',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tiktok',
    followersCount: 8200,
    followingCount: 120,
    postsCount: 89,
    connectedAt: '2024-02-01',
  },
  {
    id: 'acc-yt-1',
    platform: 'youtube',
    username: '@your_channel',
    displayName: 'あなたのChannel',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=youtube',
    followersCount: 3100,
    followingCount: 0,
    postsCount: 47,
    connectedAt: '2024-03-10',
  },
];

// ============================================================
// Posts
// ============================================================

export const dummyPosts: Post[] = [
  {
    id: 'post-1',
    accountId: 'acc-ig-1',
    platform: 'instagram',
    title: '朝活ルーティン5選｜フォロワー1万人が実践',
    thumbnailUrl: 'https://picsum.photos/seed/post1/400/600',
    postedAt: '2024-06-01T07:00:00',
    duration: 45,
    metrics: {
      views: 182000,
      likes: 9800,
      comments: 430,
      shares: 1200,
      saves: 4300,
      reach: 210000,
      impressions: 280000,
      engagementRate: 8.4,
      retentionRate: 72,
    },
    hashtags: ['#朝活', '#ルーティン', '#習慣化', '#モーニングルーティン'],
    caption: '毎朝5時に起きて実践しているルーティンを紹介します✨',
    isViral: true,
  },
  {
    id: 'post-2',
    accountId: 'acc-ig-1',
    platform: 'instagram',
    title: '東京カフェ巡り｜インスタ映えスポット10選',
    thumbnailUrl: 'https://picsum.photos/seed/post2/400/600',
    postedAt: '2024-06-05T12:00:00',
    duration: 60,
    metrics: {
      views: 94000,
      likes: 5200,
      comments: 280,
      shares: 620,
      saves: 2800,
      reach: 110000,
      impressions: 145000,
      engagementRate: 6.1,
      retentionRate: 65,
    },
    hashtags: ['#東京カフェ', '#カフェ巡り', '#インスタ映え', '#東京グルメ'],
    caption: '東京で絶対行くべきカフェをまとめました☕',
    isViral: false,
  },
  {
    id: 'post-3',
    accountId: 'acc-tt-1',
    platform: 'tiktok',
    title: '知らないと損する節約術3選',
    thumbnailUrl: 'https://picsum.photos/seed/post3/400/600',
    postedAt: '2024-06-08T19:00:00',
    duration: 30,
    metrics: {
      views: 320000,
      likes: 28000,
      comments: 1200,
      shares: 4500,
      saves: 8900,
      reach: 350000,
      impressions: 420000,
      engagementRate: 12.3,
      retentionRate: 81,
    },
    hashtags: ['#節約', '#お金', '#生活費', '#節約術'],
    caption: '月3万円節約できた方法を公開します💰',
    isViral: true,
  },
  {
    id: 'post-4',
    accountId: 'acc-tt-1',
    platform: 'tiktok',
    title: '筋トレ初心者向け｜自宅でできる5分メニュー',
    thumbnailUrl: 'https://picsum.photos/seed/post4/400/600',
    postedAt: '2024-06-10T20:00:00',
    duration: 35,
    metrics: {
      views: 45000,
      likes: 2100,
      comments: 89,
      shares: 230,
      saves: 780,
      reach: 52000,
      impressions: 68000,
      engagementRate: 3.2,
      retentionRate: 48,
    },
    hashtags: ['#筋トレ', '#自宅トレーニング', '#フィットネス'],
    caption: '器具なしで全身鍛える方法💪',
    isViral: false,
  },
  {
    id: 'post-5',
    accountId: 'acc-yt-1',
    platform: 'youtube',
    title: '【完全解説】カメラ初心者が最初に買うべき機材',
    thumbnailUrl: 'https://picsum.photos/seed/post5/400/600',
    postedAt: '2024-06-03T17:00:00',
    duration: 55,
    metrics: {
      views: 78000,
      likes: 3400,
      comments: 210,
      shares: 890,
      saves: 1900,
      reach: 88000,
      impressions: 120000,
      engagementRate: 7.2,
      retentionRate: 68,
    },
    hashtags: ['#カメラ初心者', '#カメラ機材', '#YouTube'],
    caption: '失敗しないカメラ選びを解説します📸',
    isViral: true,
  },
  {
    id: 'post-6',
    accountId: 'acc-yt-1',
    platform: 'youtube',
    title: '動画編集ソフト比較｜Premiere vs DaVinci',
    thumbnailUrl: 'https://picsum.photos/seed/post6/400/600',
    postedAt: '2024-06-12T15:00:00',
    duration: 58,
    metrics: {
      views: 22000,
      likes: 890,
      comments: 64,
      shares: 140,
      saves: 420,
      reach: 26000,
      impressions: 35000,
      engagementRate: 4.1,
      retentionRate: 52,
    },
    hashtags: ['#動画編集', '#Premiere', '#DaVinci'],
    caption: '無料と有料、どっちがいいの？',
    isViral: false,
  },
];

// ============================================================
// Follower Growth
// ============================================================

const generateFollowerData = (): FollowerDataPoint[] => {
  const data: FollowerDataPoint[] = [];
  const platforms: Array<'instagram' | 'tiktok' | 'youtube'> = ['instagram', 'tiktok', 'youtube'];
  const baseFollowers = { instagram: 11000, tiktok: 7200, youtube: 2800 };
  const growthRate = { instagram: 120, tiktok: 85, youtube: 25 };

  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    platforms.forEach((platform) => {
      const noise = Math.floor(Math.random() * 60) - 20;
      data.push({
        date: dateStr,
        followers: baseFollowers[platform] + growthRate[platform] * (29 - i) + noise,
        platform,
      });
    });
  }
  return data;
};

export const dummyFollowerData = generateFollowerData();

// ============================================================
// AI Analysis
// ============================================================

export const dummyAIAnalyses: AIAnalysis[] = [
  {
    postId: 'post-1',
    viralReasons: [
      '「朝活」「1万人が実践」という権威性のあるタイトル',
      '冒頭3秒でベネフィットを明示',
      '保存率が高いリスト形式のコンテンツ構成',
      '投稿時間（7:00AM）がターゲット層の起床直後にマッチ',
    ],
    improvementPoints: [
      'ハッシュタグをニッチなものと拡散系を組み合わせる',
      'コメントへの返信率を上げてエンゲージメントを維持',
    ],
    recommendedPostTime: '07:00',
    recommendedDuration: 45,
    openingIdea: '「これ知らないと朝が変わらない」から始めることで視聴継続率アップ',
    titleSuggestions: [
      '毎朝これだけで変わる｜フォロワー1万人の朝活習慣',
      '朝5時起きを1ヶ月続けた結果【劇的変化】',
    ],
    captionSuggestion: '実際に変化を感じた習慣TOP5をコメントで教えてください✨ 保存して後で見返してね📌',
    hashtagSuggestions: ['#朝活', '#早起き', '#習慣化', '#自己啓発', '#モーニングルーティン', '#生産性向上'],
    postingFrequency: '週4回（月・水・金・日）',
    generatedAt: '2024-06-15T10:00:00',
  },
  {
    postId: 'post-3',
    viralReasons: [
      '「知らないと損する」という損失回避の心理を活用',
      '30秒の短尺で情報密度が高い',
      'TikTokアルゴリズムに最適な視聴維持率81%',
      '保存・シェアを促す実用的コンテンツ',
    ],
    improvementPoints: [
      'テロップを大きく・見やすくするとスマホ視聴率向上',
      '最後にCTAを明確に入れることでフォロー率改善可能',
    ],
    recommendedPostTime: '19:30',
    recommendedDuration: 30,
    openingIdea: '「月3万円浮いた方法、今すぐメモして」で即座に興味を引く',
    titleSuggestions: [
      '月3万円節約できた神テク【保存必須】',
      '節約のプロが実践する3つのルール',
    ],
    captionSuggestion: 'どれか一つでも試してみてね！結果をコメントで教えてくれると嬉しいです💰',
    hashtagSuggestions: ['#節約', '#お金の話', '#生活費節約', '#貯金', '#節約生活', '#お金管理'],
    postingFrequency: '毎日（19:00〜21:00投稿推奨）',
    generatedAt: '2024-06-15T10:00:00',
  },
];

// ============================================================
// Competitors
// ============================================================

export const dummyCompetitors: Competitor[] = [
  {
    id: 'comp-1',
    platform: 'instagram',
    username: '@lifestyle_jp',
    displayName: 'ライフスタイル研究所',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=comp1',
    followersCount: 89000,
    avgViews: 210000,
    avgLikes: 12000,
    postsPerWeek: 5,
    growthRate: 8.2,
    topThemes: ['朝活', '習慣化', 'ミニマリスト', '自己啓発'],
    viralPost: {
      title: '人生変わった習慣10選｜1000人が実践',
      views: 1200000,
      postedAt: '2024-05-20',
    },
  },
  {
    id: 'comp-2',
    platform: 'tiktok',
    username: '@money_hack_jp',
    displayName: 'マネーハック',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=comp2',
    followersCount: 234000,
    avgViews: 480000,
    avgLikes: 38000,
    postsPerWeek: 7,
    growthRate: 15.6,
    topThemes: ['節約', '投資', '副業', 'FIRE'],
    viralPost: {
      title: '会社員が副業で月10万稼いだ方法',
      views: 2800000,
      postedAt: '2024-05-28',
    },
  },
  {
    id: 'comp-3',
    platform: 'youtube',
    username: '@camera_pro_jp',
    displayName: 'カメラプロ',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=comp3',
    followersCount: 42000,
    avgViews: 95000,
    avgLikes: 4200,
    postsPerWeek: 3,
    growthRate: 5.1,
    topThemes: ['カメラレビュー', '撮影テクニック', '動画編集', '機材'],
    viralPost: {
      title: '【神機材】5万円以下で最高の映像が撮れるセット',
      views: 580000,
      postedAt: '2024-06-01',
    },
  },
];

// ============================================================
// World Trends
// ============================================================

export const dummyTrendingVideos: TrendingVideo[] = [
  {
    id: 'trend-1',
    platform: 'tiktok',
    country: 'US',
    genre: 'fitness',
    title: '75 Hard Challenge Day 30 Transformation',
    thumbnailUrl: 'https://picsum.photos/seed/trend1/400/600',
    videoUrl: '#',
    views: 12400000,
    likes: 980000,
    postedAt: '2024-06-10',
    viralReasons: ['Before/After変化が視覚的にわかりやすい', '30日チャレンジが継続視聴を促進', '英語圏での健康ブーム'],
    creatorName: '@fitness_us_creator',
  },
  {
    id: 'trend-2',
    platform: 'instagram',
    country: 'KR',
    genre: 'beauty',
    title: '한국 유리 피부 루틴 5단계｜Korean Glass Skin Routine',
    thumbnailUrl: 'https://picsum.photos/seed/trend2/400/600',
    videoUrl: '#',
    views: 8900000,
    likes: 720000,
    postedAt: '2024-06-08',
    viralReasons: ['韓国スキンケアへの世界的関心', '短時間で分かる構成', 'グローバルに展開するコンテンツ形式'],
    creatorName: '@kbeauty_official',
  },
  {
    id: 'trend-3',
    platform: 'youtube',
    country: 'US',
    genre: 'food',
    title: 'I Ate Only $1 Food for 7 Days Challenge',
    thumbnailUrl: 'https://picsum.photos/seed/trend3/400/600',
    videoUrl: '#',
    views: 6200000,
    likes: 410000,
    postedAt: '2024-06-05',
    viralReasons: ['チャレンジ系フォーマットの再生数安定性', '生活費への関心が高まる経済状況', 'サムネイルのコントラストが強い'],
    creatorName: '@budget_eats',
  },
  {
    id: 'trend-4',
    platform: 'tiktok',
    country: 'AU',
    genre: 'travel',
    title: 'Hidden Gems in Sydney Nobody Talks About',
    thumbnailUrl: 'https://picsum.photos/seed/trend4/400/600',
    videoUrl: '#',
    views: 4800000,
    likes: 350000,
    postedAt: '2024-06-09',
    viralReasons: ['「誰も知らない」という希少性の演出', '旅行欲求が高まる季節性', '短尺での情報圧縮が優秀'],
    creatorName: '@sydney_explorer',
  },
  {
    id: 'trend-5',
    platform: 'instagram',
    country: 'JP',
    genre: 'food',
    title: '東京で行列ができる新店舗2024',
    thumbnailUrl: 'https://picsum.photos/seed/trend5/400/600',
    videoUrl: '#',
    views: 3100000,
    likes: 280000,
    postedAt: '2024-06-11',
    viralReasons: ['「行列」という社会的証明の活用', '国内グルメコンテンツの安定需要', 'Googleトレンドとの連動'],
    creatorName: '@tokyo_foodie',
  },
  {
    id: 'trend-6',
    platform: 'tiktok',
    country: 'GB',
    genre: 'business',
    title: 'How I Made £10K This Month as a 22-Year-Old',
    thumbnailUrl: 'https://picsum.photos/seed/trend6/400/600',
    videoUrl: '#',
    views: 9700000,
    likes: 820000,
    postedAt: '2024-06-07',
    viralReasons: ['若年層の成功体験は強力なフック', '具体的な金額の提示', 'Z世代の副業・起業への関心'],
    creatorName: '@young_entrepreneur_uk',
  },
];

// ============================================================
// Content Plans
// ============================================================

export const dummyContentPlans: ContentPlan[] = [
  {
    id: 'plan-1',
    title: '「知らないと損する朝の習慣」シリーズ第1弾',
    structure: [
      '冒頭3秒：衝撃の事実提示',
      '問題提起：多くの人がやってしまっていること',
      'ハック①：具体的な方法と理由',
      'ハック②：すぐ実践できるコツ',
      'ハック③：効果の証拠・データ提示',
      'CTA：保存＋フォロー誘導',
    ],
    shootingInstructions: '自然光のある窓辺で撮影。テロップは白抜き大文字。BGMはlofi系。',
    textOverlays: ['知らないと損する', '※今すぐメモして', '保存必須'],
    openingHook: '「これをやめたら人生変わった」と即座に言い切る',
    cta: '「続きは次の投稿で！フォローして見逃さないで✨」',
    thumbnailConcept: 'Before/After形式。左側にドン底感、右側に明るい表情。テキスト大きめ。',
    platform: 'instagram',
    genre: 'education',
    estimatedViews: 150000,
  },
  {
    id: 'plan-2',
    title: '【節約×貯金】月5万円を半年で貯めた全記録',
    structure: [
      '冒頭：「半年で30万貯まった」と結論から言う',
      '月ごとの貯金推移をグラフで見せる',
      '実践した節約術3つを具体的に説明',
      '失敗したこと・やめたことも正直に話す',
      'まとめ：誰でも真似できるポイントを3つ',
      'CTA：コメントで貯金額を報告してもらう',
    ],
    shootingInstructions: '手元とスマホ画面を映す。通帳・アプリ画面も見せるとリアリティ向上。',
    textOverlays: ['月5万円節約', '実録公開', '保存して真似して'],
    openingHook: '「半年で30万貯まりました」と実績を先出し',
    cta: '「今月の貯金額をコメントで教えて！一緒に頑張ろう💪」',
    thumbnailConcept: '通帳orアプリの残高画面（モザイクあり）＋「30万達成」のデカ文字',
    platform: 'tiktok',
    genre: 'business',
    estimatedViews: 400000,
  },
];

// ============================================================
// Calendar
// ============================================================

const generateCalendar = (): CalendarEntry[] => {
  const entries: CalendarEntry[] = [];
  const formats: Array<'reel' | 'post' | 'story' | 'short'> = ['reel', 'post', 'story', 'short'];
  const goals: Array<'awareness' | 'engagement' | 'conversion' | 'retention'> = [
    'awareness', 'engagement', 'conversion', 'retention',
  ];
  const platforms: Array<'instagram' | 'tiktok' | 'youtube'> = ['instagram', 'tiktok', 'youtube'];
  const titles = [
    '朝活ルーティン公開', '節約術3選', 'カフェ巡りVlog', '筋トレ5分メニュー',
    '週末の過ごし方', '読書感想シェア', 'Q&A動画', 'プロダクトレビュー',
    'ビフォーアフター', 'ハック系ショート',
  ];

  for (let i = 0; i < 30; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    if (i % 2 === 0) {
      entries.push({
        id: `cal-${i}`,
        date: date.toISOString().split('T')[0],
        platform: platforms[i % 3],
        title: titles[i % titles.length],
        format: formats[i % 4],
        goal: goals[i % 4],
        status: i < 3 ? 'posted' : i < 6 ? 'in_progress' : 'planned',
      });
    }
  }
  return entries;
};

export const dummyCalendar = generateCalendar();

// ============================================================
// Dashboard Summary
// ============================================================

export const dummyDashboardSummary: DashboardSummary = {
  totalViewsThisMonth: 741000,
  totalSavesThisMonth: 19100,
  totalFollowerGainThisMonth: 2340,
  bestPost: dummyPosts[2],
  viralPosts: dummyPosts.filter((p) => p.isViral),
  competitorRanking: dummyCompetitors,
  worldTrendRanking: dummyTrendingVideos.slice(0, 5),
};
