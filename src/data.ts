import type { NewsItem } from './types';

// 由于ABS官网没有公开RSS Feed，我们使用模拟数据
// 实际应用中可通过CORS代理或其他方式获取真实数据
export const mockNewsData: NewsItem[] = [
  {
    id: '1',
    title: 'Winter crops recover with 20% rise in value for 2024-25',
    description: 'Australian winter crops have shown significant recovery in the 2024-25 season, with total value increasing by 20% compared to the previous year.',
    date: '2026-02-27',
    url: 'https://www.abs.gov.au/media-centre/media-releases/winter-crops-recover-20-rise-value-2024-25',
    category: 'Agriculture'
  },
  {
    id: '2',
    title: '15 million people employed in December 2025',
    description: 'Australia reaches a new milestone with 15 million people employed as of December 2025, according to the latest Labour Account Australia release.',
    date: '2026-03-06',
    url: 'https://www.abs.gov.au/release-calendar/latest-releases',
    category: 'Labour'
  },
  {
    id: '3',
    title: 'CPI rises 0.8% in December quarter',
    description: 'The Consumer Price Index (CPI) increased by 0.8% in the December 2025 quarter, with annual inflation remaining moderate.',
    date: '2026-01-29',
    url: 'https://www.abs.gov.au/statistics/economy/price-indexes-australia',
    category: 'Prices'
  },
  {
    id: '4',
    title: 'Population reaches 27 million',
    description: "Australia's population has reached 27 million, driven by natural increase and net overseas migration.",
    date: '2026-03-10',
    url: 'https://www.abs.gov.au/statistics/population',
    category: 'Population'
  },
  {
    id: '5',
    title: 'Retail trade up 2.4% in January',
    description: 'Retail trade values increased by 2.4% in January 2026 compared to the previous month, showing continued consumer spending strength.',
    date: '2026-02-05',
    url: 'https://www.abs.gov.au/statistics/industry/retail-and-wholesale-trade',
    category: 'Retail'
  },
  {
    id: '6',
    title: 'Housing approvals decline 5.2%',
    description: 'Building approvals fell by 5.2% in December 2025, reflecting subdued conditions in the residential construction sector.',
    date: '2026-02-03',
    url: 'https://www.abs.gov.au/statistics/industry/building-and-construction',
    category: 'Construction'
  },
  {
    id: '7',
    title: 'Wage growth stable at 4.2% annually',
    description: 'Annual wage growth remained stable at 4.2% in the December 2025 quarter, consistent with gradual labor market tightening.',
    date: '2026-02-20',
    url: 'https://www.abs.gov.au/statistics/labour/wages-and-earnings',
    category: 'Labour'
  },
  {
    id: '8',
    title: 'International merchandise trade surplus $5.8bn',
    description: 'Australia recorded a merchandise trade surplus of $5.8 billion in January 2026, driven by strong resource exports.',
    date: '2026-03-05',
    url: 'https://www.abs.gov.au/statistics/economy/international-trade',
    category: 'Trade'
  },
  {
    id: '9',
    title: 'Business investment falls 1.5%',
    description: 'New business investment decreased by 1.5% in the December 2025 quarter, reflecting cautious capital spending outlook.',
    date: '2026-02-25',
    url: 'https://www.abs.gov.au/statistics/economy/national-accounts',
    category: 'Business'
  },
  {
    id: '10',
    title: 'Tourism exports recover to pre-pandemic levels',
    description: 'International tourism exports have recovered to 95% of pre-pandemic levels, with strong rebound in visitor arrivals.',
    date: '2026-01-15',
    url: 'https://www.abs.gov.au/statistics/industry/tourism',
    category: 'Tourism'
  }
];

export const categories = [
  'All',
  'Agriculture',
  'Labour',
  'Prices',
  'Population',
  'Retail',
  'Construction',
  'Trade',
  'Business',
  'Tourism'
];

// 模拟API调用获取新闻
export const fetchNews = async (): Promise<NewsItem[]> => {
  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 800));
  return mockNewsData;
};
