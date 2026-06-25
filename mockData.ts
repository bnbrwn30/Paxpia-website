// src/mockData.ts
export interface VideoItem {
  id: string;
  username: string;
  description: string;
  tags: string[];
  videoUrl: string;
  likes: string;
  comments: number;
  shares: string;
}

export const MOCK_VIDEOS: VideoItem[] = [
  {
    id: '1',
    username: 'jon0988bruddasling',
    description: 'Paxpia Web Sandbox engine build preview!',
    tags: ['paxpia', 'fyp', 'webdev'],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-tree-with-yellow-flowers-against-the-sky-42475-large.mp4', // Safe public test stream
    likes: '20.3K',
    comments: 7459,
    shares: '17.6K'
  },
  {
    id: '2',
    username: 'developer_prime',
    description: 'Coding short-form streaming interfaces from scratch.',
    tags: ['react', 'typescript', 'vite'],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-waves-crashing-on-rocks-from-above-41712-large.mp4',
    likes: '45.1K',
    comments: 1290,
    shares: '8.4K'
  }
];