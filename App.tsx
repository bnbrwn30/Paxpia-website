import React, { useState, useRef, useEffect } from 'react';
import { palette, dark } from './theme';
import { MOCK_VIDEOS } from './mockData';
import { 
  IoFlame,
  IoHome, 
  IoCompass, 
  IoPeople, 
  IoRadio, 
  IoChatbubbleEllipses,
  IoSearch,          
  IoNotifications,   
  IoPersonCircle,
  IoTimeOutline,         
  IoCloseCircleOutline,
  IoAdd,                        // 👈 Added to fix ChatGPT missing import
  IoHeartOutline,               // 👈 Added to fix ChatGPT missing import
  IoChatbubbleOutline,          // 👈 Added to fix ChatGPT missing import
  IoShareSocialOutline,         // 👈 Added to fix ChatGPT missing import
  IoBookmarkOutline, 
  IoHeart, 
  IoChatbubble, 
  IoArrowRedo, 
  IoBookmark             // 👈 Added to fix ChatGPT missing import
} from "react-icons/io5";

export default function App() {
  const [activeTab, setActiveTab] = useState('For You');
  
  // ─── SEARCH STATE LOGIC ───
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchHistory, setSearchHistory] = useState([
    'adonay mada444',
    'react native setups',
    'webdev animation tricks',
    'coding live streams'
  ]);

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const [likedVideos, setLikedVideos] = useState<Record<string, boolean>>({});
const toggleLike = (id: string) => {
  setLikedVideos(prev => ({ ...prev, [id]: !prev[id] }));
};

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestionPool = [
    'adonay 1',
    'adonaymada444',
    'adonay 444',
    'adonay and janey',
    'adonay tiktok video',
    'Adonay foundation official',
    'react layout design',
    'flutterflow vs react native'
  ];

  const filteredSuggestions = searchQuery.trim() === '' 
    ? [] 
    : suggestionPool.filter(item => item.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleSearchSubmit = (queryText: string) => {
    if (!queryText.trim()) return;
    setSearchQuery(queryText);
    setIsSearchFocused(false);
    
    if (!searchHistory.includes(queryText)) {
      setSearchHistory([queryText, ...searchHistory.slice(0, 5)]);
    }
  };

  const removeHistoryItem = (e: React.MouseEvent, indexToRemove: number) => {
    e.stopPropagation(); 
    setSearchHistory(searchHistory.filter((_, i) => i !== indexToRemove));
  };

  // ─── HELPER FUNCTION ───
  // Safe helper to keep numbers clean if numbers exceed thousands (fixes ChatGPT crash)
  const formatCount = (count: number | string) => {
    if (typeof count === 'string') return count;
    if (count >= 1000) return (count / 1000).toFixed(1) + 'K';
    return count;
  };

  // ─── VIDEO FEED: DRAG-TO-SCROLL LOGIC ───
  const feedRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startY = useRef(0);
  const startScrollTop = useRef(0);
  const [isGrabbing, setIsGrabbing] = useState(false);

  const handleFeedMouseDown = (e: React.MouseEvent) => {
    const el = feedRef.current;
    if (!el) return;
    isDragging.current = true;
    startY.current = e.pageY;
    startScrollTop.current = el.scrollTop;
    // disable snap while actively dragging so it tracks the cursor smoothly
    el.style.scrollSnapType = 'none';
    setIsGrabbing(true);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current || !feedRef.current) return;
      e.preventDefault();
      const delta = e.pageY - startY.current;
      feedRef.current.scrollTop = startScrollTop.current - delta;
    };

    const handleMouseUp = () => {
      if (!isDragging.current || !feedRef.current) return;
      isDragging.current = false;
      setIsGrabbing(false);
      const el = feedRef.current;
      el.style.scrollSnapType = 'y mandatory';
      // snap to whichever slide is closest to fully in view after release
      const slideHeight = el.clientHeight;
      const index = Math.round(el.scrollTop / slideHeight);
      el.scrollTo({ top: index * slideHeight, behavior: 'smooth' });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '240px 1fr', 
      height: '100vh',
      backgroundColor: dark.background,
      color: dark.text,
      fontFamily: 'sans-serif',
    }}>
      
      {/* Infinite continuous vinyl record animation keyframes loop */}
      <style>{`
        @keyframes vinylSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .feed-scroll::-webkit-scrollbar { display: none; }
      `}</style>
      
      {/* 📥 1. LEFT COLUMN: SIDEBAR */}
      <aside
        style={{
          backgroundColor: dark.background,
          padding: '20px 12px',
          display: 'flex',
          flexDirection: 'column',
          userSelect: 'none',
          position: 'relative',
          borderRight: `1px solid ${dark.border}`
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '0 12px',
            marginBottom: '20px',
          }}
        >
          <img 
            src="/paxpia-logo.png" 
            alt="Paxpia Logo"
            style={{
              width: 50,
              height: 50,
              borderRadius: 12, 
              objectFit: 'contain', 
              display: 'block'
            }}
          />

          <div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: dark.text, marginBottom: '4px' }}>
              Paxpia
            </div>
            <div style={{ fontSize: '14px', fontWeight: 500, color: dark.textSecondary }}>
              Learn. Stream. Earn.
            </div>
          </div>
        </div>

        {/* SEARCH BAR SYSTEM */}
        <div 
          ref={searchContainerRef}
          style={{ position: 'relative', marginBottom: '22px', zIndex: 50 }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: dark.surface,
              border: isSearchFocused ? `1px solid ${palette.primary}` : `1px solid ${dark.border}`,
              borderRadius: '14px',
              padding: '12px',
              transition: 'border-color 0.2s ease',
            }}
          >
            <IoSearch
              size={18}
              color={isSearchFocused ? palette.primary : dark.textSecondary}
              style={{ cursor: 'pointer' }}
              onClick={() => handleSearchSubmit(searchQuery)}
            />

            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit(searchQuery)}
              placeholder="Search..."
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: dark.text,
                fontSize: '15.5px',
              }}
            />

            {searchQuery && (
              <IoCloseCircleOutline
                size={18}
                color={dark.textSecondary}
                style={{ cursor: 'pointer' }}
                onClick={() => setSearchQuery('')}
              />
            )}
          </div>

          {/* SUGGESTION DROPDOWN OVERLAY */}
          {isSearchFocused && (
            <div
              style={{
                position: 'absolute',
                top: 'calc(100% + 6px)',
                left: 0,
                right: 0,
                background: '#161823', 
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                boxShadow: '0px 12px 32px rgba(0, 0, 0, 0.5)',
                padding: '8px 0',
                maxHeight: '320px',
                overflowY: 'auto',
              }}
            >
              {searchQuery.trim() !== '' && (
                <div>
                  {filteredSuggestions.length > 0 ? (
                    filteredSuggestions.map((item, idx) => (
                      <div
                        key={`suggest-${idx}`}
                        onClick={() => handleSearchSubmit(item)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '10px 16px',
                          cursor: 'pointer',
                          fontSize: '14.5px',
                          color: dark.text,
                          transition: 'background 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <IoSearch size={16} color={dark.textSecondary} />
                        <span>{item}</span>
                      </div>
                    ))
                  ) : (
                    <div style={{ padding: '12px 16px', fontSize: '14px', color: dark.textSecondary }}>
                      Search for "{searchQuery}"
                    </div>
                  )}
                </div>
              )}

              {searchQuery.trim() === '' && (
                <div>
                  <div style={{ padding: '6px 16px 4px 16px', fontSize: '12px', fontWeight: 600, color: dark.textSecondary, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Recent Searches
                  </div>
                  {searchHistory.length > 0 ? (
                    searchHistory.map((item, idx) => (
                      <div
                        key={`hist-${idx}`}
                        onClick={() => handleSearchSubmit(item)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '12px',
                          padding: '10px 16px',
                          cursor: 'pointer',
                          fontSize: '14.5px',
                          color: dark.text,
                          transition: 'background 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <IoTimeOutline size={16} color={dark.textSecondary} />
                        <span style={{ flex: 1 }}>{item}</span>
                        <IoCloseCircleOutline 
                          size={16} 
                          color={dark.textSecondary} 
                          style={{ opacity: 0.7 }}
                          onClick={(e) => removeHistoryItem(e, idx)}
                        />
                      </div>
                    ))
                  ) : (
                    <div style={{ padding: '12px 16px', fontSize: '14px', color: dark.textSecondary, fontStyle: 'italic' }}>
                      No recent search history
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Navigation Tabs */}
        {[
          { name: 'For You', icon: <IoFlame size={24} /> },
          { name: 'Explore', icon: <IoCompass size={24} /> },
          { name: 'Following', icon: <IoPeople size={24} /> },
          { name: 'LIVE', icon: <IoRadio size={24} /> },
          { name: 'Messages', icon: <IoChatbubbleEllipses size={24} />, count: 3 },
          { name: 'Notifications', icon: <IoNotifications size={24} />, count: 12 },
        ].map((item) => {
          const isSelected = activeTab === item.name;

          return (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              style={{
                width: '100%',
                padding: '12px 16px',
                marginBottom: '6px',
                border: 'none',
                borderRadius: '14px',
                background: 'transparent',
                color: isSelected ? palette.primary : dark.text,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                fontSize: '18px',
                fontWeight: 600, 
                transition: 'background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                willChange: 'background-color, color',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = dark.surface;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', color: 'inherit' }}>
                {item.icon}
              </div>

              <span>{item.name}</span>

              {item.count && (
                <div
                  style={{
                    marginLeft: 'auto',
                    minWidth: '20px',
                    height: '20px',
                    borderRadius: '999px',
                    background: '#ff375f',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '0 6px',
                  }}
                >
                  {item.count}
                </div>
              )}
            </button>
          );
        })}

        {/* Profile Info segment */}
        <div
          style={{
            marginTop: 'auto',
            background: dark.surface,
            borderRadius: '16px',
            padding: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <IoPersonCircle size={42} color={palette.primary} />
          <div>
            <div style={{ fontWeight: 600 }}>Biruck</div>
            <div style={{ fontSize: '12px', color: dark.textSecondary }}>@biruck</div>
          </div>
        </div>
      </aside>

      {/* ─── STREAM LAYER LAYOUT CONTAINER ─── */}
      <main
        ref={feedRef}
        onMouseDown={handleFeedMouseDown}
        className="feed-scroll"
        style={{
          height: '100vh',
          overflowY: 'scroll',
          scrollSnapType: 'y mandatory',
          scrollbarWidth: 'none',
          cursor: isGrabbing ? 'grabbing' : 'grab',
          userSelect: 'none',
        }}
      >
        {MOCK_VIDEOS.map((video) => (
          <div 
            key={video.id}
            style={{
              height: '100vh',
              width: '100%',
              scrollSnapAlign: 'start',
              scrollSnapStop: 'always',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexShrink: 0,
            }}
          >
            {/* Inner row keeps the original 520px video + action-rail layout,
                now sized to fill the full-height slide instead of being capped at 800px */}
            <div style={{
              width: '520px',
              height: 'calc(100vh - 48px)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
            }}>

              {/* 🎬 2. CENTER FEED: VIDEO PLAYER FRAME */}
              <div style={{
                position: 'relative',
                width: '400px',
                height: '100%',
                backgroundColor: '#000000',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0px 8px 24px rgba(0,0,0,0.5)'
              }}>
                <video 
                  src={video.videoUrl}
                  loop
                  autoPlay
                  muted
                  playsInline
                  draggable={false}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
                />

                {/* Overlaid Title Text Details */}
                <div style={{
                  position: 'absolute',
                  bottom: '0',
                  left: '0',
                  right: '0',
                  padding: '20px',
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.85))',
                  color: '#fff',
                  zIndex: 2
                }}>
                  <h4 style={{ margin: '0 0 6px 0', fontWeight: 'bold', fontSize: '16px' }}>@{video.username}</h4>
                  <p style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#e0e0e0', lineHeight: '1.4' }}>{video.description}</p>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {video.tags.map(tag => (
                      <span key={tag} style={{ color: palette.primary, fontSize: '13px', fontWeight: '500' }}>#{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
              {/* 🎵 3. RIGHT MOST BAR: CLEAN INTERACTIVE LAYOUT */}
              {/* 🎵 3. RIGHT MOST BAR: INTERACTIVE ACTION RAIL */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                alignItems: 'center',
                gap: '18px',
                marginLeft: '16px',
                paddingBottom: '20px',
                width: '60px'
              }}>
                
                {/* Creator Avatar (Fixed to circle) */}
                <div style={{ position: 'relative', cursor: 'pointer' }}>
                  <img 
                    src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${video.username}`} 
                    alt={video.username}
                    style={{ 
                      width: '48px', 
                      height: '48px', 
                      borderRadius: '50%', 
                      border: `2px solid ${palette.white}`,
                      objectFit: 'cover'
                    }} 
                  />
                  <div style={{
                    position: 'absolute', bottom: '-4px', right: '12px', background: palette.primary,
                    borderRadius: '50%', color: '#fff', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', width: '20px', height: '20px'
                  }}>
                    <IoAdd size={14} />
                  </div>
                </div>

                {/* Like Button (Interactive - Turns Red) */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <button 
                    onClick={() => {
                      // You'll need to define toggleLike or update a state object in your component
                      toggleLike(video.id); 
                    }} 
                    style={{ 
                      background: 'transparent', border: 'none', 
                      color: likedVideos[video.id] ? '#ff375f' : palette.white, 
                      cursor: 'pointer', padding: '8px' 
                    }}
                  >
                    <IoHeart size={28} />
                  </button>
                  <span style={{ fontSize: '12px', fontWeight: 600, marginTop: '2px' }}>
                    {formatCount(likedVideos[video.id] ? (video.likes + 1) : video.likes)}
                  </span>
                </div>

                {/* Comment */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <button style={{ background: 'transparent', border: 'none', color: palette.white, padding: '8px' }}>
                    <IoChatbubble size={28} />
                  </button>
                  <span style={{ fontSize: '12px', fontWeight: 600 }}>{formatCount(video.comments)}</span>
                </div>

                {/* Share (Modernized) */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <button style={{ background: 'transparent', border: 'none', color: palette.white, padding: '8px' }}>
                    <IoArrowRedo size={28} />
                  </button>
                  <span style={{ fontSize: '12px', fontWeight: 600 }}>{formatCount(video.shares)}</span>
                </div>

                {/* Save */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <button style={{ background: 'transparent', border: 'none', color: palette.white, padding: '8px' }}>
                    <IoBookmark size={28} />
                  </button>
                  <span style={{ fontSize: '12px', fontWeight: 600 }}>Save</span>
                </div>

                {/* Spinning Vinyl */}
                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  background: 'conic-gradient(#111 0%, #333 40%, #111 50%, #333 90%, #111 100%)',
                  animation: 'vinylSpin 4s linear infinite', border: '2px solid #333'
                }} />
              </div>  {/* Right bar end*/}
            </div>
          </div>
        ))}
      </main>

    </div>
  );
}