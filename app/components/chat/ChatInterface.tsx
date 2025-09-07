'use client';

import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { createChat } from '@/redux/reducer/CommonReducer';
import ChatSidebar from './ChatSidebar';
import ChatArea from './ChatArea';
import { Menu, X } from 'lucide-react';

export default function ChatInterface() {
  const dispatch = useAppDispatch();
  const { currentChatId } = useAppSelector(state => state.common);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Create some sample chats on initial load for demo purposes
  useEffect(() => {
    const hasInitialized = localStorage.getItem('chat-initialized');
    if (!hasInitialized) {
      // Create sample chats
      setTimeout(() => {
        dispatch(createChat({ name: 'General Discussion' }));
      }, 100);

      setTimeout(() => {
        dispatch(createChat({ name: 'Project Updates' }));
      }, 200);

      setTimeout(() => {
        dispatch(createChat({ name: 'Random Thoughts' }));
      }, 300);

      localStorage.setItem('chat-initialized', 'true');
    }
  }, [dispatch]);

  // Close mobile menu when a chat is selected
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [currentChatId]);

  return (
    <div className='flex h-screen' style={{ background: 'var(--background)' }}>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className='lg:hidden fixed top-6 left-6 z-50 p-3 rounded-xl glass-dark shadow-elegant hover:scale-110 transition-all duration-300'
        style={{ color: 'var(--foreground)' }}
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className='lg:hidden fixed inset-0 bg-black bg-opacity-60 z-30 backdrop-blur-sm'
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 fixed lg:relative z-40 lg:z-auto
        transition-transform duration-500 ease-out
      `}
      >
        <ChatSidebar />
      </div>

      {/* Main Chat Area */}
      <div className='flex-1 lg:flex-1'>
        <ChatArea />
      </div>
    </div>
  );
}
