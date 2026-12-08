import React, { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Send, MessageCircle } from 'lucide-react';
import io from 'socket.io-client';

const ChatPage = () => {
  const { user, token } = useAuth();
  const [searchParams] = useSearchParams();
  const preselectedUser = searchParams.get('user');

  const [conversations, setConversations] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const bottomRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    const socket = io('/', { auth: { token } });
    socketRef.current = socket;
    socket.on('receive_message', (msg) => {
      if (msg.sender === selectedUser?._id || msg.recipient === selectedUser?._id) {
        setMessages((prev) => [...prev, msg]);
      }
    });
    return () => socket.disconnect();
  }, [token, selectedUser]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/connections');
        const accepted = res.data.filter((c) => c.status === 'accepted');
        const convs = accepted.map((c) => {
          const other = c.requester?._id === user?.id ? c.recipient : c.requester;
          return { ...other, connectionId: c._id };
        });
        setConversations(convs);
        if (preselectedUser) {
          const found = convs.find((c) => c._id === preselectedUser);
          if (found) setSelectedUser(found);
        } else if (convs.length > 0) {
          setSelectedUser(convs[0]);
        }
      } catch {}
      setLoading(false);
    };
    load();
  }, [user, preselectedUser]);

  useEffect(() => {
    if (!selectedUser) return;
    const load = async () => {
      try {
        const res = await api.get(`/messages/${selectedUser._id}`);
        setMessages(res.data || []);
      } catch {
        setMessages([]);
      }
    };
    load();
  }, [selectedUser]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async () => {
    if (!text.trim() || !selectedUser) return;
    try {
      const res = await api.post('/messages/send', { recipientId: selectedUser._id, content: text.trim() });
      setMessages((prev) => [...prev, res.data]);
      setText('');
    } catch {}
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-64 text-gray-400 text-sm">Loading…</div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-4 flex gap-0 h-[calc(100vh-56px)]">
      {/* Sidebar */}
      <div className="w-64 flex-shrink-0 border-r border-gray-200 overflow-y-auto pr-2 custom-scrollbar">
        <h2 className="text-sm font-semibold text-gray-500 px-2 py-3">Conversations</h2>
        {conversations.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-xs px-4">
            No chats yet. Connect with someone first.
          </div>
        ) : (
          conversations.map((c) => (
            <button
              key={c._id}
              onClick={() => setSelectedUser(c)}
              className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 transition ${
                selectedUser?._id === c._id ? 'bg-blue-50 text-blue-800' : 'hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold text-sm flex items-center justify-center flex-shrink-0">
                {c.profile?.fullName?.charAt(0) || '?'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{c.profile?.fullName || c.email}</p>
                <p className="text-xs text-gray-400 truncate">{c.profile?.destination?.city || 'Abroad'}</p>
              </div>
            </button>
          ))
        )}
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col pl-4 min-w-0">
        {!selectedUser ? (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <MessageCircle size={40} className="mx-auto mb-3 opacity-20" />
              <p className="text-sm">Select a conversation</p>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center gap-3 pb-3 border-b border-gray-200 mb-3">
              <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold text-sm flex items-center justify-center">
                {selectedUser.profile?.fullName?.charAt(0) || '?'}
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{selectedUser.profile?.fullName}</p>
                <p className="text-xs text-gray-400">{selectedUser.profile?.destination?.city || 'Abroad'}</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto space-y-3 pb-3 custom-scrollbar">
              {messages.length === 0 && (
                <div className="text-center text-gray-400 text-xs py-8">
                  Say hi! Start the conversation.
                </div>
              )}
              {messages.map((m, i) => {
                const isMine = m.sender === user?.id || m.sender?._id === user?.id;
                return (
                  <div key={i} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-xs px-4 py-2.5 rounded-2xl text-sm ${
                        isMine
                          ? 'bg-blue-600 text-white rounded-br-none'
                          : 'bg-gray-100 text-gray-800 rounded-bl-none'
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>
                );
              })}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="flex gap-2 pt-3 border-t border-gray-200">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Type a message…"
                className="flex-1 border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={send}
                disabled={!text.trim()}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl transition disabled:opacity-40"
              >
                <Send size={15} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
