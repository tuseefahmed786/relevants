import { Hero } from '@/sections/Hero';
import { Service } from '@/sections/Service';
import { Chart } from '@/sections/Chart';
import { ProgressContainer } from '@/sections/Progress';
import { GlobalTalent } from '@/sections/GlobalTalent';
import { InstantJobPost } from '@/sections/InstantJobPost';
import { SearchBanner } from '@/sections/SearchBanner';
export default function Home() {
  return (
    <>
      <Hero />
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <Service />
        <Chart />
        <ProgressContainer />
        <GlobalTalent />
        <InstantJobPost />
        <SearchBanner />
      </div>
    </>
  );
}
