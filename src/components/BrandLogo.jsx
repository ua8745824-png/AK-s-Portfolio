import React from 'react';

const BrandLogo = ({ size = 'medium', showText = true, onClick }) => {
  const sizeMap = {
    small: { icon: 38, title: '1.05rem', sub: '0.62rem' },
    medium: { icon: 46, title: '1.22rem', sub: '0.68rem' },
    large: { icon: 58, title: '1.45rem', sub: '0.78rem' }
  };

  const currentSize = sizeMap[size] || sizeMap.medium;

  return (
    <div
      className="brand-logo-wrapper"
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <div
        className="brand-logo-icon"
        style={{
          width: currentSize.icon,
          height: currentSize.icon,
          position: 'relative'
        }}
      >
        <svg
          viewBox="0 0 100 100"
          width="100%"
          height="100%"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="logoGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#E5A93C" />
              <stop offset="100%" stopColor="#B47814" />
            </linearGradient>
            <linearGradient id="logoEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
          </defs>
          {/* Left stalk of A with Leaf */}
          <path
            d="M 28 80 L 40 22 L 50 48"
            stroke="url(#logoGold)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Botanical leaf inside A */}
          <path
            d="M 16 72 C 16 50 34 40 42 40 C 42 58 28 78 16 72 Z"
            fill="url(#logoEmerald)"
          />
          <path
            d="M 18 70 Q 30 56 42 40"
            stroke="#064E3B"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Vertical spine of K */}
          <path
            d="M 52 22 L 52 80"
            stroke="url(#logoGold)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Upper branch of K */}
          <path
            d="M 54 48 L 78 24"
            stroke="url(#logoGold)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Lower branch of K with DNA ladder */}
          <path
            d="M 54 48 L 80 80"
            stroke="url(#logoGold)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* DNA base pairs rungs on the lower leg */}
          <line x1="60" y1="55" x2="66" y2="50" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
          <line x1="66" y1="63" x2="73" y2="58" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
          <line x1="72" y1="71" x2="79" y2="66" stroke="#34D399" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>

      {showText && (
        <div className="brand-title-group">
          <div
            className="brand-title-main"
            style={{ fontSize: currentSize.title }}
          >
            AK <span>BIOLOGY</span>
          </div>
          <div
            className="brand-title-sub"
            style={{ fontSize: currentSize.sub }}
          >
            A C A D E M Y
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
