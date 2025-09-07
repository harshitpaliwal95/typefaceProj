'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Smile } from 'lucide-react';

interface MessageInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export default function MessageInput({
  onSendMessage,
  disabled = false,
}: MessageInputProps) {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [message]);

  return (
    <div
      className='border-t p-6 glass-dark'
      style={{ borderColor: 'var(--border)' }}
    >
      <div className='flex space-x-4 justify-center items-center'>
        {/* Emoji button (placeholder for future enhancement) */}

        {/* Message input */}
        <div className='flex-1 relative'>
          <textarea
            ref={textareaRef}
            value={message}
            onChange={e => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder='Type a message...'
            disabled={disabled}
            className='w-full px-6 py-4 rounded-2xl resize-none outline-none transition-all duration-300 placeholder-gray-500 shadow-elegant no-scrollbar'
            style={{
              background: 'var(--input)',
              color: 'var(--foreground)',
              border: '1px solid var(--border)',
              minHeight: '52px',
              maxHeight: '120px',
            }}
            rows={1}
          />

          {/* Character count (optional) */}
          {message.length > 500 && (
            <div
              className='absolute -top-7 right-3 text-xs'
              style={{ color: 'var(--muted-foreground)' }}
            >
              {message.length}/1000
            </div>
          )}
        </div>

        {/* Send button */}
        <button
          onClick={handleSend}
          disabled={!message.trim() || disabled}
          className={`p-3 rounded-full transition-all duration-300 ${
            message.trim() && !disabled
              ? 'btn-primary hover:scale-110 shadow-glow'
              : 'glass-dark cursor-not-allowed opacity-50'
          }`}
          title='Send message'
        >
          <Send
            size={20}
            className={message.trim() && !disabled ? 'text-white' : ''}
            style={{
              color:
                !message.trim() || disabled
                  ? 'var(--muted-foreground)'
                  : undefined,
            }}
          />
        </button>
      </div>
    </div>
  );
}
