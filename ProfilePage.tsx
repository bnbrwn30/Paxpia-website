import React, { useState } from 'react';
import { IoSettingsOutline, IoShareOutline, IoPeople, IoEllipsisHorizontal } from 'react-icons/io5';
import ProfileVideoGrid from './ProfileVideoGrid'; // Assuming you created this component

interface ProfilePageProps {
  username?: string;
  isOwnProfile?: boolean;
}

export default function ProfilePage({ username = 'biruck', isOwnProfile = true }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState('videos');
  const displayName = username.charAt(0).toUpperCase() + username.slice(1);

  // Mock data representing different video states
  const videoData = {
    videos: [{ id: 1, thumbnail: 'https://picsum.photos/300/400?random=1', likes: '102K' }],
    reposts: [{ id: 2, thumbnail: 'https://picsum.photos/300/400?random=2', likes: '84K' }],
    liked: [{ id: 3, thumbnail: 'https://picsum.photos/300/400?random=3', likes: '129K' }]
  };

  const getActiveData = () => {
    switch (activeTab) {
      case 'reposts': return videoData.reposts;
      case 'liked': return videoData.liked;
      default: return videoData.videos;
    }
  };

  return (
    <div style={{ padding: '40px 60px', color: '#fff', minHeight: '100vh', backgroundColor: '#000' }}>
      
      {/* Header Section */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '24px', marginBottom: '30px' }}>
        <img
          src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${username}`}
          alt={username}
          style={{ width: '120px', height: '120px', borderRadius: '50%', background: '#333' }}
        />
        <div>
          <h1 style={{ margin: '0 0 10px 0', fontSize: '32px' }}>{displayName}</h1>
          <p style={{ color: '#888', margin: '0 0 15px 0' }}>@{username}</p>
          
          <div style={{ display: 'flex', gap: '20px', fontSize: '16px', marginBottom: '20px' }}>
            <span><strong>556</strong> Following</span>
            <span><strong>4125</strong> Followers</span>
            <span><strong>165K</strong> Likes</span>
          </div>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
            {isOwnProfile ? (
              <>
                <button style={{ padding: '8px 24px', borderRadius: '4px', border: 'none', fontWeight: 'bold', cursor: 'pointer', background: '#333', color: '#fff' }}>Edit profile</button>
                <button style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid #333', background: 'transparent', color: '#fff', cursor: 'pointer' }}><IoSettingsOutline size={20} /></button>
              </>
            ) : (
              <>
                <button style={{ padding: '8px 32px', borderRadius: '4px', border: 'none', fontWeight: 'bold', cursor: 'pointer', background: '#fe2c55', color: '#fff' }}>Follow</button>
                <button style={{ padding: '8px 24px', borderRadius: '4px', border: '1px solid #333', background: 'transparent', color: '#fff', cursor: 'pointer' }}>Message</button>
                <button style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid #333', background: 'transparent', color: '#fff', cursor: 'pointer' }}><IoPeople size={20} /></button>
                <button style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid #333', background: 'transparent', color: '#fff', cursor: 'pointer' }}><IoEllipsisHorizontal size={20} /></button>
              </>
            )}
            <button style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid #333', background: 'transparent', color: '#fff', cursor: 'pointer' }}><IoShareOutline size={20} /></button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: '1px solid #333', display: 'flex', gap: '40px', paddingBottom: '10px', marginBottom: '20px' }}>
        {['videos', 'reposts', 'liked'].map((tab) => (
          <span 
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{ 
              fontWeight: activeTab === tab ? 'bold' : 'normal',
              borderBottom: activeTab === tab ? '2px solid #fff' : 'none',
              paddingBottom: '10px',
              textTransform: 'capitalize',
              cursor: 'pointer',
              color: activeTab === tab ? '#fff' : '#666'
            }}
          >
            {tab}
          </span>
        ))}
      </div>

      {/* Grid Content */}
      <ProfileVideoGrid videos={getActiveData()} />
    </div>
  );
}