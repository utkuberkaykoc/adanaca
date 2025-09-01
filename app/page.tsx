'use client';

import { useState, useEffect, ChangeEvent } from 'react';
import { SozlukItem } from './types';
import WordCard from './components/WordCard';
import SearchBar from './components/SearchBar';
import { getSozlukData } from './utils/data';

const containerStyle = {
  minHeight: '100vh',
  background: 'linear-gradient(to bottom, #fff7ed 0%, #ffffff 100%)',
  padding: '3rem 1rem'
};

const mainContainerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 1rem'
};

const headerStyle = {
  textAlign: 'center' as const,
  marginBottom: '4rem',
  position: 'relative' as const
};

const titleStyle = {
  fontSize: '3rem',
  fontWeight: '800',
  background: 'linear-gradient(135deg, #ea580c 0%, #f97316 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  marginBottom: '1rem',
  position: 'relative' as const,
  display: 'inline-block'
};

const subtitleStyle = {
  fontSize: '1.25rem',
  color: '#4b5563',
  maxWidth: '600px',
  margin: '0 auto',
  lineHeight: '1.6'
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
  gap: '2rem',
  padding: '2rem 0'
};

const notFoundStyle = {
  textAlign: 'center' as const,
  padding: '4rem 0',
  color: '#4b5563',
  fontSize: '1.25rem'
};

const loadingStyle = {
  textAlign: 'center' as const,
  padding: '4rem 0',
  color: '#4b5563',
  fontSize: '1.25rem'
};

const statsStyle = {
  display: 'flex',
  justifyContent: 'center',
  gap: '2rem',
  marginTop: '2rem'
};

const statItemStyle = {
  textAlign: 'center' as const,
  padding: '1rem 2rem',
  backgroundColor: 'white',
  borderRadius: '1rem',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
};

const statNumberStyle = {
  fontSize: '2rem',
  fontWeight: 'bold',
  color: '#ea580c',
  marginBottom: '0.5rem'
};

const statLabelStyle = {
  color: '#4b5563',
  fontSize: '0.875rem'
};

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sozlukData, setSozlukData] = useState<SozlukItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (window.location.pathname === '/') {
      const savedScrollPosition = localStorage.getItem('homeScrollPosition');
      if (savedScrollPosition) {
        const scrollY = parseInt(savedScrollPosition, 10);
        
        window.scrollTo(0, scrollY);
        
        const checkAndRestore = () => {
          if (window.scrollY !== scrollY) {
            window.scrollTo(0, scrollY);
          }
        };
        
        const timer1 = setTimeout(checkAndRestore, 10);
        const timer2 = setTimeout(checkAndRestore, 50);
        const timer3 = setTimeout(checkAndRestore, 100);
        const timer4 = setTimeout(checkAndRestore, 200);
        const timer5 = setTimeout(checkAndRestore, 500);
        
        const finalTimer = setTimeout(() => {
          checkAndRestore();
          localStorage.removeItem('homeScrollPosition');
        }, 1000);
        
        return () => {
          clearTimeout(timer1);
          clearTimeout(timer2);
          clearTimeout(timer3);
          clearTimeout(timer4);
          clearTimeout(timer5);
          clearTimeout(finalTimer);
        };
      }
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.location.pathname === '/') {
        const currentScroll = window.scrollY;
        localStorage.setItem('homeScrollPosition', currentScroll.toString());
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getSozlukData();
        setSozlukData(data);
      } catch (error) {
        console.error('Veri yüklenirken hata oluştu:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const filteredWords = sozlukData.filter((word) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      word.kelime.toLowerCase().includes(searchLower) ||
      word.turkce.toLowerCase().includes(searchLower)
    );
  });

  if (isLoading) {
    return (
      <div style={containerStyle}>
        <div style={mainContainerStyle}>
          <div style={loadingStyle}>
            <p>Sözlük yükleniyor...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={mainContainerStyle}>
        <header style={headerStyle}>
          <h1 style={titleStyle}>
            Adana Lehçesi Sözlüğü
          </h1>
          <p style={subtitleStyle}>
            Adana'nın zengin kültür mirasını yansıtan yerel kelimeleri keşfedin
          </p>
        </header>

        <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />

        {filteredWords.length === 0 ? (
          <div style={notFoundStyle}>
            <p>
              "{searchTerm}" ile ilgili sonuç bulunamadı.
            </p>
          </div>
        ) : (
          <div style={gridStyle}>
            {filteredWords.map((word) => (
              <WordCard
                key={word.slug}
                slug={word.slug}
                kelime={word.kelime}
                turkce={word.turkce}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}