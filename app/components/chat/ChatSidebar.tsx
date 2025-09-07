'use client';

import React, { useState } from 'react';
import { useAppSelector, useAppDispatch } from '@/redux/store';
import {
  createChat,
  setCurrentChat,
  deleteChat,
} from '@/redux/reducer/CommonReducer';
import { Plus, MessageCircle, Trash2, Search } from 'lucide-react';

export default function ChatSidebar() {
  const dispatch = useAppDispatch();
  const { chats, currentChatId } = useAppSelector(state => state.common);
  const [showNewChatInput, setShowNewChatInput] = useState(false);
  const [newChatName, setNewChatName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleCreateChat = () => {
    if (newChatName.trim()) {
      dispatch(createChat({ name: newChatName.trim() }));
      setNewChatName('');
      setShowNewChatInput(false);
    }
  };

  const handleDeleteChat = (chatId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(deleteChat(chatId));
  };

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div
      className='w-80 lg:w-80 flex flex-col h-screen slide-in-left'
      style={{ background: 'var(--sidebar)' }}
    >
      {/* Header */}
      <div className='p-6 border-b' style={{ borderColor: 'var(--border)' }}>
        <div className='flex items-center justify-between mb-6'>
          <div className='flex items-center space-x-3'>
            <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center'>
              <MessageCircle className='text-white' size={18} />
            </div>
            <h1 className='text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent'>
              Chats
            </h1>
          </div>
          <button
            onClick={() => setShowNewChatInput(true)}
            className='p-2 rounded-xl glass-dark hover:scale-110 transition-all duration-300 group'
            style={{ color: 'var(--muted-foreground)' }}
            title='New Chat'
          >
            <Plus
              size={20}
              className='group-hover:rotate-90 transition-transform duration-300'
            />
          </button>
        </div>

        {/* Search */}
        <div className='relative'>
          <Search
            className='absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors duration-200'
            style={{ color: 'var(--muted-foreground)' }}
            size={16}
          />
          <input
            type='text'
            placeholder='Search chats...'
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className='w-full pl-12 pr-4 py-3 rounded-xl glass-dark outline-none transition-all duration-300 placeholder-gray-500'
            style={{
              background: 'var(--input)',
              color: 'var(--foreground)',
              border: '1px solid var(--border)',
            }}
          />
        </div>
      </div>

      {/* New Chat Input */}
      {showNewChatInput && (
        <div
          className='p-6 border-b fade-in'
          style={{
            borderColor: 'var(--border)',
            background: 'var(--sidebar-accent)',
          }}
        >
          <div className='space-y-4'>
            <input
              type='text'
              placeholder='Enter chat name...'
              value={newChatName}
              onChange={e => setNewChatName(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') handleCreateChat();
                if (e.key === 'Escape') {
                  setShowNewChatInput(false);
                  setNewChatName('');
                }
              }}
              className='w-full px-4 py-3 rounded-xl glass-dark outline-none transition-all duration-300 placeholder-gray-500'
              style={{
                background: 'var(--input)',
                color: 'var(--foreground)',
                border: '1px solid var(--border)',
              }}
              autoFocus
            />
            <div className='flex gap-3'>
              <button
                onClick={handleCreateChat}
                className='flex-1 px-4 py-2 btn-primary text-white text-sm font-medium rounded-xl'
              >
                Create Chat
              </button>
              <button
                onClick={() => {
                  setShowNewChatInput(false);
                  setNewChatName('');
                }}
                className='px-4 py-2 text-sm font-medium rounded-xl glass-dark transition-all duration-300 hover:scale-105'
                style={{ color: 'var(--muted-foreground)' }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chat List */}
      <div className='flex-1 overflow-y-auto custom-scrollbar p-3'>
        {filteredChats.length === 0 ? (
          <div
            className='p-8 text-center'
            style={{ color: 'var(--muted-foreground)' }}
          >
            {chats.length === 0 ? (
              <div className='space-y-4 fade-in'>
                <div className='w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-600/20 flex items-center justify-center'>
                  <MessageCircle
                    size={32}
                    style={{ color: 'var(--muted-foreground)' }}
                  />
                </div>
                <div>
                  <p className='font-medium mb-2'>No chats yet</p>
                  <p className='text-sm opacity-75'>
                    Create your first chat to get started
                  </p>
                </div>
              </div>
            ) : (
              <p className='fade-in'>No chats match your search</p>
            )}
          </div>
        ) : (
          <div className='space-y-2'>
            {filteredChats.map((chat, index) => (
              <div
                key={chat.id}
                onClick={() => dispatch(setCurrentChat(chat.id))}
                className={`group relative p-4 cursor-pointer chat-item transition-all duration-300 ${
                  currentChatId === chat.id ? 'shadow-glow' : ''
                }`}
                style={{
                  background:
                    currentChatId === chat.id
                      ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))'
                      : 'var(--sidebar-accent)',
                  border:
                    currentChatId === chat.id
                      ? '1px solid rgba(99, 102, 241, 0.3)'
                      : '1px solid var(--border)',
                  animationDelay: `${index * 50}ms`,
                }}
              >
                <div className='flex items-start justify-between'>
                  <div className='flex items-start space-x-3 flex-1 min-w-0'>
                    <div className='online-indicator'>
                      <div className='w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-medium text-sm shadow-lg'>
                        {chat.name.charAt(0).toUpperCase()}
                      </div>
                    </div>
                    <div className='flex-1 min-w-0'>
                      <h3
                        className='font-semibold truncate mb-1'
                        style={{ color: 'var(--foreground)' }}
                      >
                        {chat.name}
                      </h3>
                      <div className='flex items-center justify-between'>
                        <p
                          className='text-sm'
                          style={{ color: 'var(--muted-foreground)' }}
                        >
                          {chat.messages.length === 0
                            ? 'No messages yet'
                            : `${chat.messages.length} message${chat.messages.length === 1 ? '' : 's'}`}
                        </p>
                        <span
                          className='text-xs'
                          style={{ color: 'var(--muted-foreground)' }}
                        >
                          {formatTime(chat.lastMessageAt)}
                        </span>
                      </div>
                      {chat.messages.length > 0 && (
                        <p
                          className='text-sm truncate mt-1 opacity-75'
                          style={{ color: 'var(--muted-foreground)' }}
                        >
                          {chat.messages[chat.messages.length - 1].content}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={e => handleDeleteChat(chat.id, e)}
                    className='opacity-0 group-hover:opacity-100 p-2 rounded-lg glass-dark hover:scale-110 transition-all duration-300'
                    style={{ color: 'var(--destructive)' }}
                    title='Delete Chat'
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
