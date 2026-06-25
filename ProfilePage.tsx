import React from 'react';

export default function ProfilePage() {
  return (
    <div style={{ padding: '40px', color: '#fff', height: '100vh', overflowY: 'auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
        <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px' }}>B</div>
        <div>
          <h1 style={{ margin: 0 }}>Biruck</h1>
          <p style={{ color: '#888', margin: '5px 0' }}>@biruck</p>
          <div style={{ display: 'flex', gap: '20px', marginTop: '10px' }}>
            <span><strong>0</strong> Following</span>
            <span><strong>0</strong> Followers</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: '1px solid #333', display: 'flex', gap: '30px', paddingBottom: '10px' }}>
        <span>Videos</span>
        <span style={{ color: '#666' }}>Liked</span>
      </div>

      <div style={{ textAlign: 'center', marginTop: '100px', color: '#666' }}>
        <p>No videos yet</p>
      </div>
    </div>
  );
}