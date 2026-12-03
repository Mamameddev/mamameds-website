'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { legacyDestinations } from '@/lib/cms/expansion';
export function LegacyLinks() {
  const router = useRouter();
  useEffect(() => {
    const follow = () => { const destination = legacyDestinations[window.location.hash.slice(1)]; if (destination) router.replace(destination); };
    follow(); window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, [router]);
  return null;
}
