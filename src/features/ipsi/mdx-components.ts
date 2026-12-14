import type { MdxComponentsMap } from './lib/posts';
import { Stat, StatGrid } from './components/mdx/StatGrid';
import { ComparisonTable } from './components/mdx/ComparisonTable';
import { AdmissionTimeline } from './components/mdx/AdmissionTimeline';
import { BarChart } from './components/mdx/BarChart';
import { RatioBar } from './components/mdx/RatioBar';
import { Callout } from './components/mdx/Callout';
import { FAQ } from './components/mdx/FAQ';
import { CheckList } from './components/mdx/CheckList';

/**
 * MDX 본문에서 바로 사용할 수 있는 입시 분석 컴포넌트 모음.
 * 예) <StatGrid><Stat label="경쟁률" value="45:1" /></StatGrid>
 */
export const ipsiMdxComponents: MdxComponentsMap = {
  StatGrid,
  Stat,
  ComparisonTable,
  AdmissionTimeline,
  BarChart,
  RatioBar,
  Callout,
  FAQ,
  CheckList,
};
