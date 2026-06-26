import React, { useState, useRef, useEffect } from 'react';
import { palette, dark } from './theme';
import {
  IoArrowBack,
  IoSearch,
  IoEllipsisHorizontal,
  IoSend,
  IoHappy,
  IoImageOutline,
  IoMicOutline,
  IoCheckmarkDone,
  IoCheckmark,
  IoAdd,
  IoVideocam,
  IoCall,
  IoChevronDown,
} from 'react-icons/io5';

// ─── TYPES ───────────────────────────────────────────────────────────────────

interface Message {
  id: string;
  text: string;
  fromMe: boolean;
  time: string;
  read: boolean;
}

interface Conversation {
  id: string;
  username: string;
  displayName: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  messages: Message[];
}

// ─── MOCK DATA ────────────────────────────────────────────────────────────────

const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: '1',
    username: 'adonay_mada',
    displayName: 'Adonay Mada',
    lastMessage: 'bro that video was 🔥🔥',
    time: '2m',
    unread: 3,
    online: true,
    messages: [
      { id: 'm1', text: 'yo what up', fromMe: false, time: '10:21 AM', read: true },
      { id: 'm2', text: 'not much just editing', fromMe: true, time: '10:22 AM', read: true },
      { id: 'm3', text: 'bro that video was 🔥🔥', fromMe: false, time: '10:24 AM', read: false },
      { id: 'm4', text: 'how did you edit that transition', fromMe: false, time: '10:24 AM', read: false },
      { id: 'm5', text: 'which one lol', fromMe: false, time: '10:25 AM', read: false },
    ],
  },
  {
    id: '2',
    username: 'kalkidan_t',
    displayName: 'Kalkidan Tesfaye',
    lastMessage: 'can you collab with me next week?',
    time: '18m',
    unread: 1,
    online: true,
    messages: [
      { id: 'm1', text: 'hey! love your content', fromMe: false, time: '9:00 AM', read: true },
      { id: 'm2', text: 'thanks means a lot 🙏', fromMe: true, time: '9:05 AM', read: true },
      { id: 'm3', text: 'can you collab with me next week?', fromMe: false, time: '9:10 AM', read: false },
    ],
  },
  {
    id: '3',
    username: 'dawit.dev',
    displayName: 'Dawit Bekele',
    lastMessage: 'You: sent ✓✓',
    time: '1h',
    unread: 0,
    online: false,
    messages: [
      { id: 'm1', text: 'did you push the new build?', fromMe: true, time: '8:00 AM', read: true },
      { id: 'm2', text: 'yeah its on github', fromMe: false, time: '8:02 AM', read: true },
      { id: 'm3', text: 'cool ill check it out', fromMe: true, time: '8:03 AM', read: true },
    ],
  },
  {
    id: '4',
    username: 'miriam_eth',
    displayName: 'Miriam Haile',
    lastMessage: 'omg I shared your video everywhere 😭',
    time: '3h',
    unread: 0,
    online: false,
    messages: [
      { id: 'm1', text: 'omg I shared your video everywhere 😭', fromMe: false, time: 'Yesterday', read: true },
      { id: 'm2', text: 'aww thank you so much!!', fromMe: true, time: 'Yesterday', read: true },
    ],
  },
  {
    id: '5',
    username: 'yonas_codes',
    displayName: 'Yonas Girma',
    lastMessage: 'You: check out this repo',
    time: 'Yesterday',
    unread: 0,
    online: true,
    messages: [
      { id: 'm1', text: 'check out this repo', fromMe: true, time: 'Yesterday', read: true },
      { id: 'm2', text: 'nice! react or next?', fromMe: false, time: 'Yesterday', read: true },
      { id: 'm3', text: 'react for now, migrating later', fromMe: true, time: 'Yesterday', read: true },
    ],
  },
  {
    id: '6',
    username: 'selam_live',
    displayName: 'Selam Abebe',
    lastMessage: 'when is your next LIVE?',
    time: 'Mon',
    unread: 0,
    online: false,
    messages: [
      { id: 'm1', text: 'when is your next LIVE?', fromMe: false, time: 'Monday', read: true },
      { id: 'm2', text: 'probably friday evening', fromMe: true, time: 'Monday', read: true },
      { id: 'm3', text: 'will be there 👀', fromMe: false, time: 'Monday', read: true },
    ],
  },
];

// ─── AVATAR HELPER ────────────────────────────────────────────────────────────

function Avatar({ seed, size = 44, online = false }: { seed: string; size?: number; online?: boolean }) {
  return (
    <div style={{ position: 'relative', flexShrink: 0 }}>
      <img
        src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${seed}`}
        alt={seed}
        style={{ width: size, height: size, borderRadius: '50%', display: 'block' }}
      />
      {online && (
        <div style={{
          position: 'absolute', bottom: 1, right: 1,
          width: 10, height: 10, borderRadius: '50%',
          background: '#22c55e',
          border: `2px solid ${dark.background}`,
        }} />
      )}
    </div>
  );
}

// ─── CONVERSATION LIST ────────────────────────────────────────────────────────

function ConversationList({
  conversations,
  activeId,
  onSelect,
  searchQuery,
  onSearch,
}: {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (c: Conversation) => void;
  searchQuery: string;
  onSearch: (q: string) => void;
}) {
  const filtered = conversations.filter(c =>
    c.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{
      width: '300px',
      flexShrink: 0,
      borderRight: `1px solid ${dark.border}`,
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      backgroundColor: dark.background,
    }}>
      {/* List Header */}
      <div style={{ padding: '20px 16px 12px', borderBottom: `1px solid ${dark.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <span style={{ fontSize: '18px', fontWeight: 700, color: dark.text }}>Messages</span>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: dark.surface,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}>
            <IoAdd size={18} color={dark.text} />
          </div>
        </div>

        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          background: dark.surface,
          border: `1px solid ${dark.border}`,
          borderRadius: '12px',
          padding: '8px 12px',
        }}>
          <IoSearch size={15} color={dark.textSecondary} />
          <input
            value={searchQuery}
            onChange={e => onSearch(e.target.value)}
            placeholder="Search messages..."
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              color: dark.text, fontSize: '14px',
            }}
          />
        </div>
      </div>

      {/* Online avatars strip */}
      <div style={{ padding: '12px 16px', borderBottom: `1px solid ${dark.border}`, overflowX: 'auto' }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          {conversations.filter(c => c.online).map(c => (
            <div
              key={c.id}
              onClick={() => onSelect(c)}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer', flexShrink: 0 }}
            >
              <Avatar seed={c.username} size={46} online />
              <span style={{ fontSize: '11px', color: dark.textSecondary, maxWidth: '48px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {c.displayName.split(' ')[0]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Conversation rows */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {filtered.map(c => (
          <div
            key={c.id}
            onClick={() => onSelect(c)}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '12px 16px',
              cursor: 'pointer',
              background: activeId === c.id ? dark.surface : 'transparent',
              borderLeft: activeId === c.id ? `3px solid ${palette.primary}` : '3px solid transparent',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => { if (activeId !== c.id) e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
            onMouseLeave={e => { if (activeId !== c.id) e.currentTarget.style.background = 'transparent'; }}
          >
            <Avatar seed={c.username} size={44} online={c.online} />

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                <span style={{ fontSize: '14px', fontWeight: c.unread > 0 ? 700 : 500, color: dark.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '140px' }}>
                  {c.displayName}
                </span>
                <span style={{ fontSize: '11px', color: dark.textSecondary, flexShrink: 0, marginLeft: '6px' }}>{c.time}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  fontSize: '13px',
                  color: c.unread > 0 ? dark.text : dark.textSecondary,
                  fontWeight: c.unread > 0 ? 600 : 400,
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '160px',
                }}>
                  {c.lastMessage}
                </span>
                {c.unread > 0 && (
                  <div style={{
                    minWidth: '18px', height: '18px', borderRadius: '99px',
                    background: palette.primary,
                    color: '#fff', fontSize: '11px', fontWeight: 700,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '0 5px', flexShrink: 0, marginLeft: '6px',
                  }}>
                    {c.unread}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── CHAT VIEW ────────────────────────────────────────────────────────────────

function ChatView({ conversation, onBack }: { conversation: Conversation; onBack: () => void }) {
  const [messages, setMessages] = useState<Message[]>(conversation.messages);
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages(conversation.messages);
  }, [conversation.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;
    const msg: Message = {
      id: `m${Date.now()}`,
      text,
      fromMe: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
    };
    setMessages(prev => [...prev, msg]);
    setInput('');
  };

  // Group messages by date bucket (simple: all same so just render flat for now)
  // Show date divider before first message only
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: dark.background }}>

      {/* Chat Header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        padding: '14px 20px',
        borderBottom: `1px solid ${dark.border}`,
        flexShrink: 0,
      }}>
        {/* Back button — visible always for mobile feel, useful on narrow screens */}
        <button
          onClick={onBack}
          style={{
            background: 'transparent', border: 'none', cursor: 'pointer',
            color: dark.text, display: 'flex', alignItems: 'center', padding: '4px',
            borderRadius: '8px',
          }}
          onMouseEnter={e => e.currentTarget.style.background = dark.surface}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <IoArrowBack size={22} />
        </button>

        <Avatar seed={conversation.username} size={40} online={conversation.online} />

        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: '15px', color: dark.text }}>{conversation.displayName}</div>
          <div style={{ fontSize: '12px', color: conversation.online ? '#22c55e' : dark.textSecondary }}>
            {conversation.online ? 'Active now' : 'Offline'}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '4px' }}>
          {[
            { icon: <IoCall size={20} />, label: 'Call' },
            { icon: <IoVideocam size={20} />, label: 'Video' },
            { icon: <IoEllipsisHorizontal size={20} />, label: 'More' },
          ].map(btn => (
            <button
              key={btn.label}
              title={btn.label}
              style={{
                background: 'transparent', border: 'none', cursor: 'pointer',
                color: dark.text, width: 36, height: 36,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: '50%',
              }}
              onMouseEnter={e => e.currentTarget.style.background = dark.surface}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {btn.icon}
            </button>
          ))}
        </div>
      </div>

      {/* Messages Area */}
      <div style={{
        flex: 1, overflowY: 'auto', padding: '20px 24px',
        display: 'flex', flexDirection: 'column', gap: '4px',
      }}>
        {/* Date divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: '8px 0 16px' }}>
          <div style={{ flex: 1, height: '1px', background: dark.border }} />
          <span style={{ fontSize: '12px', color: dark.textSecondary }}>Today</span>
          <div style={{ flex: 1, height: '1px', background: dark.border }} />
        </div>

        {messages.map((msg, i) => {
          const isMe = msg.fromMe;
          const prevMsg = messages[i - 1];
          const nextMsg = messages[i + 1];
          const isFirst = !prevMsg || prevMsg.fromMe !== msg.fromMe;
          const isLast = !nextMsg || nextMsg.fromMe !== msg.fromMe;

          return (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                flexDirection: isMe ? 'row-reverse' : 'row',
                alignItems: 'flex-end',
                gap: '8px',
                marginTop: isFirst ? '10px' : '2px',
              }}
            >
              {/* Other person's avatar — only on last bubble in a group */}
              {!isMe && (
                <div style={{ width: 28, flexShrink: 0 }}>
                  {isLast && (
                    <img
                      src={`https://api.dicebear.com/7.x/pixel-art/svg?seed=${conversation.username}`}
                      style={{ width: 28, height: 28, borderRadius: '50%', display: 'block' }}
                    />
                  )}
                </div>
              )}

              <div style={{ maxWidth: '68%', display: 'flex', flexDirection: 'column', alignItems: isMe ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  padding: '10px 14px',
                  borderRadius: isMe
                    ? `18px 18px ${isLast ? '4px' : '18px'} 18px`
                    : `18px 18px 18px ${isLast ? '4px' : '18px'}`,
                  background: isMe ? palette.primary : dark.surface,
                  color: isMe ? '#fff' : dark.text,
                  fontSize: '14px',
                  lineHeight: '1.45',
                  wordBreak: 'break-word',
                }}>
                  {msg.text}
                </div>

                {/* Timestamp + read receipt on last message from me */}
                {isMe && isLast && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '3px' }}>
                    <span style={{ fontSize: '11px', color: dark.textSecondary }}>{msg.time}</span>
                    {msg.read
                      ? <IoCheckmarkDone size={14} color={palette.primary} />
                      : <IoCheckmark size={14} color={dark.textSecondary} />
                    }
                  </div>
                )}
                {!isMe && isLast && (
                  <span style={{ fontSize: '11px', color: dark.textSecondary, marginTop: '3px' }}>{msg.time}</span>
                )}
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input Bar */}
      <div style={{
        padding: '12px 16px',
        borderTop: `1px solid ${dark.border}`,
        display: 'flex', alignItems: 'center', gap: '10px',
        flexShrink: 0,
      }}>
        <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: dark.textSecondary, display: 'flex', alignItems: 'center', padding: '4px' }}>
          <IoAdd size={22} />
        </button>
        <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: dark.textSecondary, display: 'flex', alignItems: 'center', padding: '4px' }}>
          <IoImageOutline size={22} />
        </button>
        <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: dark.textSecondary, display: 'flex', alignItems: 'center', padding: '4px' }}>
          <IoMicOutline size={22} />
        </button>

        <div style={{
          flex: 1,
          display: 'flex', alignItems: 'center', gap: '8px',
          background: dark.surface,
          border: `1px solid ${dark.border}`,
          borderRadius: '24px',
          padding: '8px 14px',
        }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
            placeholder="Message..."
            style={{
              flex: 1, background: 'transparent', border: 'none', outline: 'none',
              color: dark.text, fontSize: '14px',
            }}
          />
          <IoHappy size={20} color={dark.textSecondary} style={{ cursor: 'pointer', flexShrink: 0 }} />
        </div>

        <button
          onClick={sendMessage}
          style={{
            background: input.trim() ? palette.primary : 'transparent',
            border: input.trim() ? 'none' : `1px solid ${dark.border}`,
            borderRadius: '50%',
            width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            transition: 'background 0.2s',
            flexShrink: 0,
          }}
        >
          <IoSend size={16} color={input.trim() ? '#fff' : dark.textSecondary} />
        </button>
      </div>
    </div>
  );
}

// ─── EMPTY STATE ─────────────────────────────────────────────────────────────

function EmptyState() {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', color: dark.textSecondary }}>
      <div style={{ width: 64, height: 64, borderRadius: '50%', background: dark.surface, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <IoSend size={28} color={dark.textSecondary} />
      </div>
      <p style={{ fontSize: '16px', fontWeight: 600, color: dark.text, margin: 0 }}>Your messages</p>
      <p style={{ fontSize: '13px', margin: 0, textAlign: 'center', maxWidth: '220px' }}>
        Select a conversation to start messaging
      </p>
    </div>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

interface MessagesPageProps {
  onBack: () => void;
}

export default function MessagesPage({ onBack }: MessagesPageProps) {
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [activeConvo, setActiveConvo] = useState<Conversation | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      backgroundColor: dark.background,
      color: dark.text,
      fontFamily: 'sans-serif',
      overflow: 'hidden',
    }}>

      {/* Left: back button + list */}
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Back to feed */}
        <div style={{
          padding: '14px 16px',
          borderBottom: `1px solid ${dark.border}`,
          display: 'flex', alignItems: 'center', gap: '10px',
          backgroundColor: dark.background,
          flexShrink: 0,
        }}>
          <button
            onClick={onBack}
            style={{
              background: 'transparent', border: 'none', cursor: 'pointer',
              color: dark.text, display: 'flex', alignItems: 'center', gap: '6px',
              fontSize: '14px', fontWeight: 600, padding: '6px 10px',
              borderRadius: '10px',
            }}
            onMouseEnter={e => e.currentTarget.style.background = dark.surface}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <IoArrowBack size={18} />
            Back to feed
          </button>
        </div>

        <ConversationList
          conversations={conversations}
          activeId={activeConvo?.id ?? null}
          onSelect={setActiveConvo}
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
        />
      </div>

      {/* Right: chat or empty */}
      {activeConvo
        ? <ChatView conversation={activeConvo} onBack={() => setActiveConvo(null)} />
        : <EmptyState />
      }
    </div>
  );
}