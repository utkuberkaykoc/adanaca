'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import AudioPlayer from '../../components/AudioPlayer';
import { SozlukItem } from '../../types';
import { getSozlukItemBySlug } from '../../utils/data';

const containerStyle = {
  minHeight: '100vh',
  backgroundColor: '#f9fafb',
  padding: '2rem 1rem'
};

const mainContainerStyle = {
  maxWidth: '1200px',
  margin: '0 auto'
};

const backLinkStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  color: '#ea580c',
  marginBottom: '1.5rem',
  textDecoration: 'none'
};

const cardStyle = {
  backgroundColor: 'white',
  borderRadius: '0.5rem',
  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  padding: '1.5rem',
  maxWidth: '48rem',
  margin: '0 auto'
};

const titleStyle = {
  fontSize: '2.25rem',
  fontWeight: 'bold',
  color: '#ea580c',
  marginBottom: '0.5rem'
};

const meaningStyle = {
  fontSize: '1.25rem',
  color: '#374151',
  marginBottom: '1rem'
};

const exampleBoxStyle = {
  backgroundColor: '#fff7ed',
  padding: '1rem',
  borderRadius: '0.375rem',
  marginBottom: '1.5rem'
};

const exampleTitleStyle = {
  fontSize: '1.125rem',
  fontWeight: '500',
  color: '#1f2937',
  marginBottom: '0.5rem'
};

const exampleTextStyle = {
  color: '#374151',
  fontStyle: 'italic'
};

const notFoundContainerStyle: React.CSSProperties = {
  minHeight: '100vh',
  backgroundColor: '#f9fafb',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center'
};

const notFoundTextStyle = {
  textAlign: 'center' as const
};

const notFoundTitleStyle = {
  fontSize: '1.875rem',
  fontWeight: 'bold',
  color: '#ea580c',
  marginBottom: '1rem'
};

const notFoundMessageStyle = {
  color: '#4b5563',
  marginBottom: '1.5rem'
};

const buttonStyle = {
  backgroundColor: '#f97316',
  color: 'white',
  padding: '0.5rem 1rem',
  borderRadius: '0.375rem',
  textDecoration: 'none'
};

const loadingStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
  color: '#4b5563'
};

export default function WordDetail() {
  const params = useParams();
  const slug = params.slug as string;
  
  const [word, setWord] = useState<SozlukItem | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadWordDetail() {
      try {
        const wordData = await getSozlukItemBySlug(slug);
        setWord(wordData);
      } catch (error) {
        console.error('Kelime detayı yüklenirken hata oluştu:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadWordDetail();
  }, [slug]);

  if (isLoading) {
    return (
      <div style={loadingStyle}>
        <p>Kelime yükleniyor...</p>
      </div>
    );
  }

  if (!word) {
    return (
      <div style={notFoundContainerStyle}>
        <div style={notFoundTextStyle}>
          <h1 style={notFoundTitleStyle}>
            Kelime Bulunamadı
          </h1>
          <p style={notFoundMessageStyle}>
            Aradığınız kelime sözlükte bulunmamaktadır.
          </p>
          <Link href="/" style={buttonStyle}>
            Ana Sayfaya Dön
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={mainContainerStyle}>
        <Link href="/" style={backLinkStyle}>
          <svg xmlns="http://www.w3.org/2000/svg" style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.25rem' }} viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
          Ana Sayfaya Dön
        </Link>
        
        <div style={cardStyle}>
          <h1 style={titleStyle}>
            {word.kelime}
          </h1>
          
          <div style={meaningStyle}>
            <span style={{ fontWeight: '500' }}>Anlamı:</span> {word.turkce}
          </div>
          
          <div style={exampleBoxStyle}>
            <h2 style={exampleTitleStyle}>
              Örnek Cümle:
            </h2>
            <p style={exampleTextStyle}>
              "{word.cumle}"
            </p>
          </div>
          
          <AudioPlayer audioSrc={word.ses} />
        </div>
      </div>
    </div>
  );
}