import { PayloadAction, createSlice } from "@reduxjs/toolkit";

type PageType = "storyteller" | "pricing" | "doc" | "home";

export interface Message {
  id: string;
  content: string;
  timestamp: number;
  userId: string;
  userName: string;
  replyToId?: string | null;
}

export interface Chat {
  id: string;
  name: string;
  messages: Message[];
  createdAt: number;
  lastMessageAt: number;
}

interface InitialState {
  waitlistModal: boolean;
  pageType: PageType;
  chats: Chat[];
  currentChatId: string | null;
  currentUser: {
    id: string;
    name: string;
  };
}

const initialState: InitialState = {
  waitlistModal: false,
  pageType: "home",
  chats: [],
  currentChatId: null,
  currentUser: {
    id: "user-1",
    name: "You",
  },
};

const commonSlice = createSlice({
  name: "common",
  initialState,
  reducers: {
    saveWaitlistModal: (state, action: PayloadAction<boolean>) => {
      state.waitlistModal = action.payload;
    },
    savePageType: (state, action: PayloadAction<PageType>) => {
      state.pageType = action.payload;
    },
    createChat: (state, action: PayloadAction<{ name: string }>) => {
      const newChat: Chat = {
        id: `chat-${Date.now()}`,
        name: action.payload.name,
        messages: [],
        createdAt: Date.now(),
        lastMessageAt: Date.now(),
      };
      state.chats.unshift(newChat);
      state.currentChatId = newChat.id;
    },
    setCurrentChat: (state, action: PayloadAction<string>) => {
      state.currentChatId = action.payload;
    },
    sendMessage: (
      state,
      action: PayloadAction<{
        chatId: string;
        content: string;
        replyToId?: string | null;
      }>
    ) => {
      const chat = state.chats.find((c) => c.id === action.payload.chatId);
      if (chat) {
        const newMessage: Message = {
          id: `msg-${Date.now()}`,
          content: action.payload.content,
          timestamp: Date.now(),
          userId: state.currentUser.id,
          userName: state.currentUser.name,
          replyToId: action.payload.replyToId || null,
        };
        chat.messages.push(newMessage);
        chat.lastMessageAt = Date.now();

        // Move chat to top of list
        const chatIndex = state.chats.findIndex(
          (c) => c.id === action.payload.chatId
        );
        if (chatIndex > 0) {
          const [movedChat] = state.chats.splice(chatIndex, 1);
          state.chats.unshift(movedChat);
        }
      }
    },
    deleteChat: (state, action: PayloadAction<string>) => {
      state.chats = state.chats.filter((chat) => chat.id !== action.payload);
      if (state.currentChatId === action.payload) {
        state.currentChatId = state.chats.length > 0 ? state.chats[0].id : null;
      }
    },
    // Simulate receiving messages from other users
    receiveMessage: (
      state,
      action: PayloadAction<{
        chatId: string;
        content: string;
        fromUser: { id: string; name: string };
      }>
    ) => {
      const chat = state.chats.find((c) => c.id === action.payload.chatId);
      if (chat) {
        const newMessage: Message = {
          id: `msg-${Date.now()}`,
          content: action.payload.content,
          timestamp: Date.now(),
          userId: action.payload.fromUser.id,
          userName: action.payload.fromUser.name,
        };
        chat.messages.push(newMessage);
        chat.lastMessageAt = Date.now();

        // Move chat to top of list
        const chatIndex = state.chats.findIndex(
          (c) => c.id === action.payload.chatId
        );
        if (chatIndex > 0) {
          const [movedChat] = state.chats.splice(chatIndex, 1);
          state.chats.unshift(movedChat);
        }
      }
    },
  },
  extraReducers: (builder) => {},
});

export const {
  saveWaitlistModal,
  savePageType,
  createChat,
  setCurrentChat,
  sendMessage,
  deleteChat,
  receiveMessage,
} = commonSlice.actions;

export default commonSlice.reducer;
