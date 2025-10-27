import React, { useState } from 'react';
import { ConversationList } from './ConversationList';
import { ChatWindow } from './ChatWindow';
import { useConversations } from '../../hooks/useConversations';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function ChatContainer() {
  const { conversations, loading, error } = useConversations();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const { toggleMessages } = useAuth();

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white z-50">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="bg-gradient-primary shadow-sm">
          <div className="container mx-auto px-4">
            <div className="flex items-center h-16">
              <button
                onClick={toggleMessages}
                className="flex items-center text-white hover:text-accent-500 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Home
              </button>
            </div>
          </div>
        </div>

        {/* Chat Interface */}
        <div className="flex-1 flex overflow-hidden">
          <ConversationList
            conversations={conversations}
            selectedId={selectedConversation}
            onSelect={setSelectedConversation}
          />
          
          {selectedConversation ? (
            <ChatWindow conversationId={selectedConversation} />
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50 text-gray-500">
              Select a conversation to start messaging
            </div>
          )}
        </div>
      </div>
    </div>
  );
}