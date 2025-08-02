
import TopNavigation from './TopNavigation';
import BottomNavigation from './BottomNavigation';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <TopNavigation />
      <main className="min-h-screen pb-20 lg:pb-0">
        {children}
      </main>
      <BottomNavigation />
    </div>
  );
}
