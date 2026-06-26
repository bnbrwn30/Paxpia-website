import React, { useState, useRef, useEffect } from 'react';
import { palette, dark } from './theme';
import { MOCK_VIDEOS } from './mockData';
import ProfilePage from './ProfilePage';
import MessagesPage from './MessagesPage';
import { 
  IoFlame,
  IoCompass, 
  IoPeople, 
  IoRadio, 
  IoChatbubbleEllipses,
  IoSearch,          
  IoNotifications,   
  IoPersonCircle,
  IoTimeOutline,         
  IoCloseCircleOutline,
  IoAdd, 
  IoHeart, 
  IoChatbubble, 
  IoArrowRedo, 
  IoBookmark
} from "react-icons/io5";


export default function App() {
  const [activeTab, setActiveTab] = useState('For You');

  // ─── PAGE NAVIGATION ───
  // null = feed, 'messages' = messages page, username string = profile page
  const [profileUsername, setProfileUsername] = useState<string | null>(null);
  const [showMessages, setShowMessages] = useState(false);

  // ─── NOTIFICATIONS PANEL ───
  const [notifOpen, setNotifOpen] = useState(false);

  // ─── SEARCH STATE ───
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
    'adonay 1', 'adonaymada444', 'adonay 444', 'adonay and janey',
    'adonay tiktok video', 'Adonay foundation official',
    'react layout design', 'flutterflow vs react native'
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

  const formatCount = (count: number | string) => {
    if (typeof count === 'string') return count;
    if (count >= 1000) return (count / 1000).toFixed(1) + 'K';
    return count;
  };

  // ─── DRAG-TO-SCROLL ───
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
    el.style.scrollSnapType = 'none';
    setIsGrabbing(true);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current || !feedRef.current) return;
      e.preventDefault();
      feedRef.current.scrollTop = startScrollTop.current - (e.pageY - startY.current);
    };
    const handleMouseUp = () => {
      if (!isDragging.current || !feedRef.current) return;
      isDragging.current = false;
      setIsGrabbing(false);
      const el = feedRef.current;
      el.style.scrollSnapType = 'y mandatory';
      const index = Math.round(el.scrollTop / el.clientHeight);
      el.scrollTo({ top: index * el.clientHeight, behavior: 'smooth' });
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // ─── MOCK NOTIFICATIONS ───
  const notifications = [
    { seed: 'adonay',   text: <><strong>adonay_mada</strong> liked your video</>,        time: '2 min ago',   unread: true  },
    { seed: 'kalkidan', text: <><strong>kalkidan_t</strong> started following you</>,     time: '14 min ago',  unread: true  },
    { seed: 'dawit',    text: <><strong>dawit.dev</strong> commented: "this is fire 🔥"</>, time: '1 hour ago', unread: true  },
    { seed: 'miriam',   text: <><strong>miriam_eth</strong> shared your video</>,         time: '3 hours ago', unread: false },
    { seed: 'yonas',    text: <><strong>yonas_codes</strong> liked your comment</>,       time: 'Yesterday',   unread: false },
  ];

  // ─── NAV HELPER ───
  const goToFeed = () => {
    setProfileUsername(null);
    setShowMessages(false);
    setNotifOpen(false);
  };

  // ─── SIDEBAR (shared across layouts) ─────────────────────────────────────
  function renderSidebar() {
    return (
      <aside style={{
        backgroundColor: dark.background,
        padding: '20px 12px',
        display: 'flex',
        flexDirection: 'column',
        userSelect: 'none',
        position: 'relative',
        borderRight: `1px solid ${dark.border}`,
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '0 12px', marginBottom: '20px' }}>
          <img src="/paxpia-logo.png" alt="Paxpia Logo" style={{ width: 50, height: 50, borderRadius: 12, objectFit: 'contain' }} />
          <div>
            <div style={{ fontSize: '22px', fontWeight: 700, color: dark.text, marginBottom: '4px' }}>Paxpia</div>
            <div style={{ fontSize: '14px', fontWeight: 500, color: dark.textSecondary }}>Learn. Stream. Earn.</div>
          </div>
        </div>

        {/* Search */}
        <div ref={searchContainerRef} style={{ position: 'relative', marginBottom: '22px', zIndex: 50 }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            background: dark.surface,
            border: isSearchFocused ? `1px solid ${palette.primary}` : `1px solid ${dark.border}`,
            borderRadius: '14px', padding: '12px',
            transition: 'border-color 0.2s ease',
          }}>
            <IoSearch size={18} color={isSearchFocused ? palette.primary : dark.textSecondary} style={{ cursor: 'pointer' }} onClick={() => handleSearchSubmit(searchQuery)} />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onKeyDown={e => e.key === 'Enter' && handleSearchSubmit(searchQuery)}
              placeholder="Search..."
              style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: dark.text, fontSize: '15.5px' }}
            />
            {searchQuery && (
              <IoCloseCircleOutline size={18} color={dark.textSecondary} style={{ cursor: 'pointer' }} onClick={() => setSearchQuery('')} />
            )}
          </div>

          {isSearchFocused && (
            <div style={{
              position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0,
              background: '#161823', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '12px', boxShadow: '0px 12px 32px rgba(0,0,0,0.5)',
              padding: '8px 0', maxHeight: '320px', overflowY: 'auto',
            }}>
              {searchQuery.trim() !== '' ? (
                filteredSuggestions.length > 0 ? filteredSuggestions.map((item, idx) => (
                  <div key={`s-${idx}`} onClick={() => handleSearchSubmit(item)}
                    style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 16px', cursor: 'pointer', fontSize: '14.5px', color: dark.text }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <IoSearch size={16} color={dark.textSecondary} /><span>{item}</span>
                  </div>
                )) : (
                  <div style={{ padding: '12px 16px', fontSize: '14px', color: dark.textSecondary }}>Search for "{searchQuery}"</div>
                )
              ) : (
                <div>
                  <div style={{ padding: '6px 16px 4px', fontSize: '12px', fontWeight: 600, color: dark.textSecondary, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Recent Searches</div>
                  {searchHistory.length > 0 ? searchHistory.map((item, idx) => (
                    <div key={`h-${idx}`} onClick={() => handleSearchSubmit(item)}
                      style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 16px', cursor: 'pointer', fontSize: '14.5px', color: dark.text }}
                      onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'}
                      onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                      <IoTimeOutline size={16} color={dark.textSecondary} />
                      <span style={{ flex: 1 }}>{item}</span>
                      <IoCloseCircleOutline size={16} color={dark.textSecondary} style={{ opacity: 0.7 }} onClick={e => removeHistoryItem(e, idx)} />
                    </div>
                  )) : (
                    <div style={{ padding: '12px 16px', fontSize: '14px', color: dark.textSecondary, fontStyle: 'italic' }}>No recent search history</div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Nav tabs */}
        {[
          { name: 'For You',       icon: <IoFlame size={24} /> },
          { name: 'Explore',       icon: <IoCompass size={24} /> },
          { name: 'Following',     icon: <IoPeople size={24} /> },
          { name: 'LIVE',          icon: <IoRadio size={24} /> },
          { name: 'Messages',      icon: <IoChatbubbleEllipses size={24} />, count: 3  },
          { name: 'Notifications', icon: <IoNotifications size={24} />,      count: 12 },
        ].map(item => {
          const isMessagesActive  = item.name === 'Messages'      && showMessages;
          const isNotifActive     = item.name === 'Notifications' && notifOpen;
          const isFeedTabSelected = !profileUsername && !showMessages && activeTab === item.name
                                    && item.name !== 'Messages' && item.name !== 'Notifications';
          const isActive = isMessagesActive || isNotifActive || isFeedTabSelected;

          return (
            <button
              key={item.name}
              onClick={() => {
                if (item.name === 'Messages') {
                  setShowMessages(true);
                  setProfileUsername(null);
                  setNotifOpen(false);
                } else if (item.name === 'Notifications') {
                  setNotifOpen(prev => !prev);
                } else {
                  setActiveTab(item.name);
                  setProfileUsername(null);
                  setShowMessages(false);
                  setNotifOpen(false);
                }
              }}
              style={{
                width: '100%', padding: '12px 16px', marginBottom: '6px',
                border: 'none', borderRadius: '14px',
                background: (isMessagesActive || isNotifActive) ? `${palette.primary}18` : 'transparent',
                color: isActive ? palette.primary : dark.text,
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '14px',
                fontSize: '18px', fontWeight: 600,
                transition: 'background-color 0.2s, color 0.2s',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.backgroundColor = dark.surface; }}
              onMouseLeave={e => { e.currentTarget.style.backgroundColor = (isMessagesActive || isNotifActive) ? `${palette.primary}18` : 'transparent'; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', color: 'inherit' }}>{item.icon}</div>
              <span>{item.name}</span>
              {item.count && (
                <div style={{
                  marginLeft: 'auto', minWidth: '20px', height: '20px', borderRadius: '999px',
                  background: '#ff375f', color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '11px', fontWeight: 700, padding: '0 6px',
                }}>
                  {item.count}
                </div>
              )}
            </button>
          );
        })}

        {/* Notifications panel */}
        {notifOpen && (
          <div style={{
            position: 'absolute', left: 'calc(100% + 12px)', bottom: '80px',
            width: '340px', background: '#161823',
            border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px',
            boxShadow: '0 16px 48px rgba(0,0,0,0.6)', zIndex: 100,
            overflow: 'hidden', animation: 'notifSlideIn 0.2s ease',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ fontWeight: 600, fontSize: '15px', color: dark.text }}>Notifications</span>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: palette.primary, cursor: 'pointer' }}>Mark all read</span>
                <IoCloseCircleOutline size={18} color={dark.textSecondary} style={{ cursor: 'pointer' }} onClick={() => setNotifOpen(false)} />
              </div>
            </div>
            <div style={{ maxHeight: '360px', overflowY: 'auto' }}>
              {notifications.map((n, i) => (
                <div key={i} className="notif-item" style={{
                  display: 'flex', alignItems: 'flex-start', gap: '12px',
                  padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)',
                  cursor: 'pointer', transition: 'background 0.15s', background: 'transparent',
                }}>
                  <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${n.seed}`} alt={n.seed} style={{ width: 40, height: 40, borderRadius: '50%', flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: '0 0 3px', fontSize: '13.5px', color: dark.textSecondary, lineHeight: '1.4' }}>{n.text}</p>
                    <p style={{ margin: 0, fontSize: '12px', color: '#555' }}>{n.time}</p>
                  </div>
                  {n.unread && <div style={{ width: 8, height: 8, borderRadius: '50%', background: palette.primary, marginTop: 6, flexShrink: 0 }} />}
                </div>
              ))}
            </div>
            <div style={{ padding: '10px 16px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <span style={{ fontSize: '13px', color: palette.primary, cursor: 'pointer' }}>See all notifications</span>
            </div>
          </div>
        )}

        {/* Profile box */}
        <div
          onClick={() => { setProfileUsername('biruck'); setShowMessages(false); }}
          style={{
            marginTop: 'auto', background: dark.surface, borderRadius: '16px',
            padding: '12px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
          }}
        >
          <IoPersonCircle size={42} color={palette.primary} />
          <div>
            <div style={{ fontWeight: 600 }}>Biruck</div>
            <div style={{ fontSize: '12px', color: dark.textSecondary }}>@biruck</div>
          </div>
        </div>
      </aside>
    );
  }

  // ─── RENDER ───────────────────────────────────────────────────────────────
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '240px 1fr',
      height: '100vh',
      backgroundColor: dark.background,
      color: dark.text,
      fontFamily: 'sans-serif',
    }}>
      <style>{`
        @keyframes vinylSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes notifSlideIn { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: translateX(0); } }
        .feed-scroll::-webkit-scrollbar { display: none; }
        .notif-item:hover { background: rgba(255,255,255,0.05) !important; }
      `}</style>

      {renderSidebar()}

      {/* Right column: Messages page, Profile page, or Feed */}
      {showMessages ? (
        <MessagesPage onBack={goToFeed} />
      ) : profileUsername ? (
        <ProfilePage username={profileUsername} />
      ) : (
        <main
          ref={feedRef}
          onMouseDown={handleFeedMouseDown}
          className="feed-scroll"
          style={{
            height: '100vh', overflowY: 'scroll',
            scrollSnapType: 'y mandatory', scrollbarWidth: 'none',
            cursor: isGrabbing ? 'grabbing' : 'grab',
            userSelect: 'none',
          }}
        >
          {MOCK_VIDEOS.map(video => (
            <div key={video.id} style={{
              height: '100vh', width: '100%',
              scrollSnapAlign: 'start', scrollSnapStop: 'always',
              display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0,
            }}>
              <div style={{ width: '520px', height: 'calc(100vh - 48px)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>

                {/* Video player */}
                <div style={{ position: 'relative', width: '400px', height: '100%', backgroundColor: '#000', borderRadius: '12px', overflow: 'hidden', boxShadow: '0px 8px 24px rgba(0,0,0,0.5)' }}>
                  <video src={video.videoUrl} loop autoPlay muted playsInline draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }} />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px', background: 'linear-gradient(transparent, rgba(0,0,0,0.85))', color: '#fff', zIndex: 2 }}>
                    <h4 onClick={e => { e.stopPropagation(); setProfileUsername(video.username); }} style={{ margin: '0 0 6px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer', display: 'inline-block' }}>
                      @{video.username}
                    </h4>
                    <p style={{ margin: '0 0 8px', fontSize: '14px', color: '#e0e0e0', lineHeight: '1.4' }}>{video.description}</p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {video.tags.map(tag => <span key={tag} style={{ color: palette.primary, fontSize: '13px', fontWeight: 500 }}>#{tag}</span>)}
                    </div>
                  </div>
                </div>

                {/* Action rail */}
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', gap: '18px', marginLeft: '16px', paddingBottom: '20px', width: '60px' }}>
                  <div onClick={e => { e.stopPropagation(); setProfileUsername(video.username); }} style={{ position: 'relative', cursor: 'pointer' }}>
                    <img src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${video.username}`} alt={video.username} style={{ width: '48px', height: '48px', borderRadius: '50%', border: `2px solid ${palette.white}`, objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', bottom: '-4px', right: '12px', background: palette.primary, borderRadius: '50%', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px' }}>
                      <IoAdd size={14} />
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <button onClick={() => toggleLike(video.id)} style={{ background: 'transparent', border: 'none', color: likedVideos[video.id] ? '#ff375f' : palette.white, cursor: 'pointer', padding: '8px' }}>
                      <IoHeart size={28} />
                    </button>
                    <span style={{ fontSize: '12px', fontWeight: 600, marginTop: '2px' }}>{formatCount(likedVideos[video.id] ? video.likes + 1 : video.likes)}</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <button style={{ background: 'transparent', border: 'none', color: palette.white, padding: '8px' }}><IoChatbubble size={28} /></button>
                    <span style={{ fontSize: '12px', fontWeight: 600 }}>{formatCount(video.comments)}</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <button style={{ background: 'transparent', border: 'none', color: palette.white, padding: '8px' }}><IoArrowRedo size={28} /></button>
                    <span style={{ fontSize: '12px', fontWeight: 600 }}>{formatCount(video.shares)}</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <button style={{ background: 'transparent', border: 'none', color: palette.white, padding: '8px' }}><IoBookmark size={28} /></button>
                    <span style={{ fontSize: '12px', fontWeight: 600 }}>Save</span>
                  </div>

                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'conic-gradient(#111 0%, #333 40%, #111 50%, #333 90%, #111 100%)', animation: 'vinylSpin 4s linear infinite', border: '2px solid #333' }} />
                </div>
              </div>
            </div>
          ))}
        </main>
      )}
    </div>
  );
}