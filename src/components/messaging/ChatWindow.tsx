import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Image as ImageIcon } from 'lucide-react';
import { useMessages } from '../../hooks/useMessages';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { AttachmentPreview } from './AttachmentPreview';

interface ChatWindowProps {
  conversationId: string;
}

export function ChatWindow({ conversationId }: ChatWindowProps) {
  const {
    messages,
    loading,
    error,
    isTyping,
    sendMessage,
    broadcastTyping
  } = useMessages(conversationId);

  const [newMessage, setNewMessage] = useState('');
  const [attachments, setAttachments] = useState<File[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout>();

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() && !attachments.length) return;

    await sendMessage(newMessage, attachments);
    setNewMessage('');
    setAttachments([]);
  };

  const handleTyping = () => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    broadcastTyping();
    typingTimeoutRef.current = setTimeout(() => {
      typingTimeoutRef.current = undefined;
    }, 3000);
  };

  if (loading) {
    return <div className="flex-1 flex items-center justify-center">Loading messages...</div>;
  }

  if (error) {
    return <div className="flex-1 flex items-center justify-center text-red-600">{error}</div>;
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Attachment Previews */}
      {attachments.length > 0 && (
        <div className="bg-white border-t p-2 flex gap-2">
          {attachments.map((file, index) => (
            <AttachmentPreview
              key={index}
              file={file}
              onRemove={() => {
                setAttachments(prev => prev.filter((_, i) => i !== index));
              }}
            />
          ))}
        </div>
      )}

      {/* Message Input */}
      <form onSubmit={handleSubmit} className="bg-white border-t p-4">
        <div className="flex items-center gap-2">
          <div className="flex gap-2">
            <label className="cursor-pointer hover:text-accent-500 transition-colors">
              <input
                type="file"
                className="hidden"
                accept="image/*"
                onChange={(e) => {
                  const files = Array.from(e.target.files || []);
                  setAttachments(prev => [...prev, ...files]);
                }}
              />
              <ImageIcon className="w-6 h-6" />
            </label>
            <label className="cursor-pointer hover:text-accent-500 transition-colors">
              <input
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx"
                onChange={(e) => {
                  const files = Array.from(e.target.files || []);
                  setAttachments(prev => [...prev, ...files]);
                }}
              />
              <Paperclip className="w-6 h-6" />
            </label>
          </div>

          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={handleTyping}
            placeholder="Type a message..."
            className="flex-1 p-2 border rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
          />

          <button
            type="submit"
            disabled={!newMessage.trim() && !attachments.length}
            className="p-2 text-accent-500 hover:text-accent-600 disabled:text-gray-400 transition-colors"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
      </form>
    </div>
  );
}