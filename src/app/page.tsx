
import { RoleSelection } from '@/components/shared/RoleSelection';

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* Animated Background Waves */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/40 via-purple-900/20 to-transparent animate-pulse" />
      </div>
      <RoleSelection />
    </main>
  );
}
