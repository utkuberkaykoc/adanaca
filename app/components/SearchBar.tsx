import { FC, ChangeEvent } from 'react';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

const containerStyle = {
  width: '100%',
  maxWidth: '32rem',
  margin: '0 auto 3rem'
};

const searchContainerStyle = {
  position: 'relative' as const,
  backgroundColor: 'white',
  borderRadius: '1rem',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  padding: '0.5rem',
  transition: 'all 0.3s ease'
};

const iconContainerStyle = {
  position: 'absolute' as const,
  top: '50%',
  left: '1rem',
  transform: 'translateY(-50%)',
  pointerEvents: 'none' as const,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const inputStyle = {
  display: 'block',
  width: '100%',
  padding: '1rem',
  paddingLeft: '3rem',
  fontSize: '1rem',
  color: '#111827',
  border: '2px solid transparent',
  borderRadius: '0.75rem',
  backgroundColor: 'white',
  outline: 'none',
  transition: 'all 0.3s ease',
  ':focus': {
    borderColor: '#ea580c',
    boxShadow: '0 0 0 3px rgba(234, 88, 12, 0.1)'
  }
};

const SearchBar: FC<SearchBarProps> = ({ searchTerm, onSearchChange }) => {
  return (
    <div style={containerStyle}>
      <div 
        style={searchContainerStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
        }}
      >
        <div style={iconContainerStyle}>
          <svg 
            style={{ 
              width: '1.25rem', 
              height: '1.25rem', 
              color: searchTerm ? '#ea580c' : '#9ca3af',
              transition: 'color 0.3s ease'
            }} 
            aria-hidden="true" 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 20 20"
          >
            <path 
              stroke="currentColor" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
            />
          </svg>
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={onSearchChange}
          style={inputStyle}
          placeholder="Kelime veya anlam ara..."
          onFocus={(e) => {
            e.currentTarget.style.borderColor = '#ea580c';
            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(234, 88, 12, 0.1)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'transparent';
            e.currentTarget.style.boxShadow = 'none';
          }}
        />
      </div>
    </div>
  );
};

export default SearchBar;