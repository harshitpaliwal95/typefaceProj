"use client";

import React from "react";
import { Message, Chat } from "@/redux/reducer/CommonReducer";
import { useAppSelector } from "@/redux/store";

interface MessageBubbleProps {
  message: Message;
  isCurrentUser: boolean;
  setReplyToId: (id: string) => void;
  currentChat: Chat;
}

export default function MessageBubble({
  message,
  isCurrentUser,
  setReplyToId,
  currentChat,
}: MessageBubbleProps) {
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const { chats, currentChatId, currentUser } = useAppSelector(
    (state) => state.common
  );
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year:
          date.getFullYear() !== today.getFullYear() ? "numeric" : undefined,
      });
    }
  };

  const replyToMessage = currentChat.messages.find(
    (msg) => msg.id === message.replyToId
  )?.content;

  console.log(message, "msg");
  console.log(currentChat, "chats");
  console.log(replyToMessage, "msg");

  return (
    <div className="flex flex-col">
      {isCurrentUser && <p className="text-sm text-right">{replyToMessage}</p>}
      <div
        className={`flex mb-4 ${isCurrentUser ? "justify-end" : "justify-start"}`}
      >
        <div
          className={`max-w-xs lg:max-w-md xl:max-w-lg ${isCurrentUser ? "order-2" : "order-1"}`}
        >
          {/* User identifier */}
          {!isCurrentUser && (
            <div className="flex items-center mb-2 fade-in">
              <div className="w-7 h-7 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold mr-3 shadow-lg">
                {message.userName.charAt(0).toUpperCase()}
              </div>
              <span
                className="text-sm font-semibold"
                style={{ color: "var(--foreground)" }}
              >
                {message.userName}
              </span>
            </div>
          )}

          {/* Message bubble */}
          <div
            className={`relative px-5 py-3 rounded-2xl shadow-elegant transition-all duration-300 hover:scale-105 ${
              isCurrentUser ? "rounded-br-md" : "rounded-bl-md"
            }`}
            style={{
              background: isCurrentUser
                ? "linear-gradient(135deg, var(--primary), #8b5cf6)"
                : "var(--card)",
              color: isCurrentUser
                ? "var(--primary-foreground)"
                : "var(--card-foreground)",
              border: isCurrentUser ? "none" : "1px solid var(--border)",
            }}
          >
            <p className="text-sm whitespace-pre-wrap break-words leading-relaxed">
              {message.content}
            </p>

            {/* Message tail */}
            <div
              className={`absolute bottom-0 ${
                isCurrentUser
                  ? "right-0 transform translate-x-1"
                  : "left-0 transform -translate-x-1"
              }`}
            >
              <div
                className="w-3 h-3 transform rotate-45"
                style={{
                  background: isCurrentUser
                    ? "linear-gradient(135deg, var(--primary), #8b5cf6)"
                    : "var(--card)",
                }}
              />
            </div>
          </div>
          {!isCurrentUser && (
            <button className="" onClick={() => setReplyToId(message.id)}>
              Reply
            </button>
          )}

          {/* Timestamp */}
          <div
            className={`mt-2 text-xs opacity-75 ${isCurrentUser ? "text-right" : "text-left"}`}
            style={{ color: "var(--muted-foreground)" }}
          >
            <span>
              {formatDate(message.timestamp)} at {formatTime(message.timestamp)}
            </span>
          </div>
        </div>

        {/* Current user avatar */}
        {isCurrentUser && (
          <div className="order-1 mr-3 mt-auto">
            <div className="w-7 h-7 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg">
              {message.userName.charAt(0).toUpperCase()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
