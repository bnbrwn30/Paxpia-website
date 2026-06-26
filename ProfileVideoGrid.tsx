import React from 'react';

interface ProfileVideoGridProps {
  videos: any[];
}

export default function ProfileVideoGrid({ videos }: ProfileVideoGridProps) {
  if (videos.length === 0) {
    return <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>No videos yet.</div>;
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
      {videos.map((video: any) => (
        <div key={video.id} style={{ borderRadius: '8px', overflow: 'hidden', aspectRatio: '3/4', background: '#222' }}>
          <img src={video.thumbnail} alt="video" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      ))}
    </div>
  );
}