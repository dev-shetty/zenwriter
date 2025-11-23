import { getFiles } from './actions';
import { ZenWriter } from '@/components/zen-writer';

export default async function Home() {
  const files = await getFiles();

  return (
    <main className="min-h-screen bg-background">
      <ZenWriter initialFiles={files} />
    </main>
  );
}
