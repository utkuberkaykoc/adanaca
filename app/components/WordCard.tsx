import Link from 'next/link';
import { FC } from 'react';

interface WordCardProps {
  slug: string;
  kelime: string;
  turkce: string;
}

const cardStyle = {
  backgroundColor: 'white',
  borderRadius: '1rem',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  padding: '1.5rem',
  transition: 'all 0.3s ease',
  cursor: 'pointer',
  marginBottom: '1rem',
  border: '1px solid #f3f4f6',
  position: 'relative' as const,
  overflow: 'hidden' as const,
  transform: 'translateY(0)',
  ':hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  },
  ':before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '4px',
    background: 'linear-gradient(90deg, #ea580c, #f97316)',
    opacity: 0,
    transition: 'opacity 0.3s ease'
  }
};

const titleStyle = {
  fontSize: '1.5rem',
  fontWeight: 'bold',
  color: '#ea580c',
  marginBottom: '0.5rem',
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem'
};

const definitionStyle = {
  color: '#4b5563',
  fontSize: '1rem',
  lineHeight: '1.5',
  marginTop: '0.5rem'
};

const badgeStyle = {
  display: 'inline-block',
  padding: '0.25rem 0.75rem',
  backgroundColor: '#fff7ed',
  color: '#ea580c',
  borderRadius: '9999px',
  fontSize: '0.875rem',
  fontWeight: '500',
  marginTop: '0.75rem'
};

const WordCard: FC<WordCardProps> = ({ slug, kelime, turkce }) => {
  const handleClick = () => {
    const currentScroll = window.scrollY;
    localStorage.setItem('homeScrollPosition', currentScroll.toString());
  };

  return (
    <Link href={`/sozluk/${slug}`} style={{ textDecoration: 'none', display: 'block' }}>
      <div
        style={cardStyle}
        onClick={handleClick}
        onMouseEnter={(e) => {
          const target = e.currentTarget;
          target.style.transform = 'translateY(-4px)';
          target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
          const before = target.querySelector(':before');
          if (before) {
            (before as HTMLElement).style.opacity = '1';
          }
        }}
        onMouseLeave={(e) => {
          const target = e.currentTarget;
          target.style.transform = 'translateY(0)';
          target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
          const before = target.querySelector(':before');
          if (before) {
            (before as HTMLElement).style.opacity = '0';
          }
        }}
      >
        <div style={{ position: 'relative' }}>
          <h2 style={titleStyle}>
            {kelime}
          </h2>
          <p style={definitionStyle}>{turkce}</p>
          <div style={badgeStyle}>Detaylar →</div>
        </div>
      </div>
    </Link>
  );
};

export default WordCard;