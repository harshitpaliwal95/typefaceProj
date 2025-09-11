"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAppSelector, useAppDispatch } from "@/redux/store";
import { sendMessage, receiveMessage } from "@/redux/reducer/CommonReducer";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";
import { MessageCircle, Users, MoreVertical } from "lucide-react";

export default function ChatArea() {
  const dispatch = useAppDispatch();
  const { chats, currentChatId, currentUser } = useAppSelector(
    (state) => state.common
  );
  const [replyToId, setReplyToId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentChat = chats.find((chat) => chat.id === currentChatId);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentChat?.messages]);

  // Simulate receiving messages from other users (for demo purposes)
  useEffect(() => {
    if (currentChat && currentChat.messages.length > 0) {
      const lastMessage = currentChat.messages[currentChat.messages.length - 1];

      // If the last message was from the current user, simulate a response after 2-5 seconds
      if (lastMessage.userId === currentUser.id) {
        const responses = [
          "That's interesting! Tell me more.",
          "I agree with your point.",
          "Thanks for sharing that.",
          "That makes sense to me.",
          "Great idea! Let's discuss this further.",
          "I hadn't thought about it that way.",
          "Could you elaborate on that?",
          "That's a good question.",
        ];

        const randomDelay = Math.random() * 3000 + 2000; // 2-5 seconds
        const timeout = setTimeout(() => {
          const randomResponse =
            responses[Math.floor(Math.random() * responses.length)];
          dispatch(
            receiveMessage({
              chatId: currentChat.id,
              content: randomResponse,
              fromUser: {
                id: `user-${Math.floor(Math.random() * 100)}`,
                name: ["Alice", "Bob", "Charlie", "Diana", "Eve"][
                  Math.floor(Math.random() * 5)
                ],
              },
            })
          );
        }, randomDelay);

        return () => clearTimeout(timeout);
      }
    }
  }, [currentChat?.messages, currentUser.id, dispatch]);

  const handleSendMessage = (content: string) => {
    if (currentChatId) {
      dispatch(sendMessage({ chatId: currentChatId, content, replyToId }));
    }
  };

  console.log(replyToId);

  if (!currentChat) {
    return (
      <div
        className="flex-1 flex items-center justify-center h-screen"
        style={{ background: "var(--background)" }}
      >
        <div className="text-center space-y-6 fade-in">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-600/20 flex items-center justify-center shadow-elegant">
            <MessageCircle size={48} style={{ color: "var(--primary)" }} />
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Welcome to Chat
            </h2>
            <p style={{ color: "var(--muted-foreground)" }} className="text-lg">
              Select a chat from the sidebar or create a new one to get started
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex-1 flex flex-col h-screen"
      style={{ background: "var(--background)" }}
    >
      {/* Chat Header */}
      <div
        className="border-b px-6 py-5 glass-dark shadow-elegant"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="online-indicator">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {currentChat.name.charAt(0).toUpperCase()}
              </div>
            </div>
            <div>
              <h2 className="font-bold text-xl bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                {currentChat.name}
              </h2>
              <div
                className="flex items-center mt-1"
                style={{ color: "var(--muted-foreground)" }}
              >
                <Users size={14} className="mr-2" />
                <span className="text-sm">
                  {currentChat.messages.length === 0
                    ? "No messages"
                    : `${currentChat.messages.length} messages`}
                </span>
                <span className="mx-2">•</span>
                <span className="text-sm text-green-400">Online</span>
              </div>
            </div>
          </div>

          {/* <button
            className='p-3 rounded-xl glass-dark hover:scale-110 transition-all duration-300'
            style={{ color: 'var(--muted-foreground)' }}
          >
            <MoreVertical size={20} />
          </button> */}
        </div>
      </div>

      {/* Messages Area */}
      <div
        className="flex-1 overflow-y-auto px-6 py-6 custom-scrollbar"
        style={{ background: "var(--background)" }}
      >
        {currentChat.messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-4 fade-in">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-500/20 to-purple-600/20 rounded-full flex items-center justify-center mx-auto shadow-elegant">
                <MessageCircle size={36} style={{ color: "var(--primary)" }} />
              </div>
              <div className="space-y-2">
                <h3
                  className="font-bold text-lg"
                  style={{ color: "var(--foreground)" }}
                >
                  Start the conversation
                </h3>
                <p
                  style={{ color: "var(--muted-foreground)" }}
                  className="text-sm"
                >
                  Send a message to begin chatting in{" "}
                  <span className="font-medium text-indigo-400">
                    {currentChat.name}
                  </span>
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {currentChat.messages.map((message, index) => (
              <div
                key={message.id}
                className="message-enter"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <MessageBubble
                  message={message}
                  isCurrentUser={message.userId === currentUser.id}
                  setReplyToId={setReplyToId}
                  currentChat={currentChat}
                />
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Message Input */}
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
}
