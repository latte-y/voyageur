import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DestinationCard } from './components/DestinationCard';
import { DestinationModal } from './components/DestinationModal';
import { Footer } from './components/Footer';
import { fetchDestinations } from './services/geminiService';
import { Destination } from './types';
import { Loader2, Frown, BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);

  // Initial fetch on mount
  useEffect(() => {
    const initData = async () => {
      try {
        const data = await fetchDestinations('');
        setDestinations(data);
      } catch (err) {
        setError('Failed to load initial inspirations.');
      } finally {
        setIsLoading(false);
      }
    };
    initData();
  }, []);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchDestinations(query);
      setDestinations(data);
    } catch (err) {
      setError('ごめんなさい、いい提案が見つかりませんでした。別の言葉で試してみてください。');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans selection:bg-teal-100 selection:text-teal-900">
      <Header />
      
      <main className="flex-grow">
        <HeroSection onSearch={handleSearch} isSearching={isLoading} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative">
          
          {/* Section Header with Magazine feel */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 px-2 gap-4">
            <div className="relative">
              <span className="absolute -top-8 left-0 text-6xl font-serif text-stone-100 -z-10 select-none">
                Curated
              </span>
              <h3 className="text-3xl font-serif text-stone-800 font-medium relative z-0">
                {isLoading ? 'Selecting...' : 'Editor\'s Picks'}
              </h3>
              <p className="text-stone-500 text-sm mt-3 max-w-md leading-relaxed">
                AIコンシェルジュが厳選した、あなたの心を満たす特別な旅先。
                クリックして、その場所の物語を読んでみてください。
              </p>
            </div>
            {!isLoading && !error && (
              <div className="flex gap-2">
                <span className="text-xs font-bold text-stone-300 uppercase tracking-widest border-b border-stone-200 pb-1">
                  {destinations.length} Stories Found
                </span>
              </div>
            )}
          </div>

          {/* Content Area */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-96 space-y-6">
              <div className="relative">
                <div className="absolute inset-0 bg-teal-100 rounded-full blur-xl animate-pulse"></div>
                <Loader2 className="w-10 h-10 text-teal-700 animate-spin relative z-10" />
              </div>
              <p className="text-stone-500 font-serif text-lg animate-pulse">素敵な旅の物語を執筆中...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center h-80 space-y-6 bg-white rounded-[2rem] border border-stone-100 shadow-sm mx-auto max-w-2xl p-8 text-center">
              <Frown className="w-12 h-12 text-stone-300" />
              <p className="text-stone-600 font-medium text-lg">{error}</p>
              <button 
                onClick={() => handleSearch('')}
                className="px-6 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-full transition-colors text-sm"
              >
                おすすめに戻る
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {destinations.map((dest) => (
                <DestinationCard 
                  key={dest.id} 
                  destination={dest} 
                  onClick={setSelectedDestination}
                />
              ))}
            </div>
          )}
        </div>

        {/* Featured Editorial Section */}
        <section className="py-24 bg-white border-y border-stone-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-5/12 space-y-8 order-2 lg:order-1">
                <div className="flex items-center gap-3 text-teal-700">
                  <BookOpen className="w-5 h-5" />
                  <span className="text-xs font-bold tracking-widest uppercase">Latest Feature</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-serif leading-[1.2] text-stone-800">
                  「寄り道」こそが、<br/>
                  旅の一番の贅沢。
                </h2>
                
                <div className="w-12 h-1 bg-teal-700/20 rounded-full" />

                <p className="text-stone-500 leading-loose font-light text-lg">
                  予定を詰め込まない旅はいかがですか？
                  ふと入った路地裏のベーカリー、地元の人との会話、予定外の美しい夕焼け。
                  効率を求めていては出会えない、心に残る瞬間について特集します。
                </p>
                
                <button className="group inline-flex items-center gap-3 text-stone-800 font-medium border-b-2 border-stone-200 pb-1 hover:border-teal-600 hover:text-teal-700 transition-all">
                  記事を読む 
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
              
              <div className="lg:w-7/12 relative order-1 lg:order-2 group cursor-pointer">
                <div className="absolute inset-0 bg-orange-100 rounded-[2rem] rotate-3 transform translate-x-4 translate-y-4 transition-transform group-hover:rotate-2 group-hover:translate-x-6 group-hover:translate-y-6 -z-10" />
                <div className="overflow-hidden rounded-[2rem] shadow-2xl">
                  <img 
                    src="https://picsum.photos/seed/reading/1200/800" 
                    alt="Slow Travel" 
                    className="w-full h-full object-cover aspect-[3/2] transform transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />

      {/* Modal */}
      {selectedDestination && (
        <DestinationModal 
          destination={selectedDestination} 
          onClose={() => setSelectedDestination(null)} 
        />
      )}
    </div>
  );
};

export default App;