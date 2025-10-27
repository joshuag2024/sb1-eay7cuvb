import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import type { Conversation } from '../../types/message';

interface ConversationListProps {
  conversations: Conversation[];
  onSelect: (conversationId: string) => void;
  selectedId?: string;
}

export function ConversationList({ 
  conversations, 
  onSelect, 
  selectedId 
}: ConversationListProps) {
  return (
    <div className="border-r border-gray-200 w-80">
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold">Messages</h2>
      </div>
      <div className="overflow-y-auto h-[calc(100vh-10rem)]">
        {conversations.map((conversation) => (
          <button
            key={conversation.id}
            onClick={() => onSelect(conversation.id)}
            className={`w-full p-4 text-left hover:bg-gray-50 ${
              selectedId === conversation.id ? 'bg-blue-50' : ''
            }`}
          >
            <div className="flex justify-between items-start mb-1">
              <span className="font-medium">
                {/* Replace with actual user name */}
                User Name
              </span>
              <span className="text-xs text-gray-500">
                {conversation.lastMessage && 
                  formatDistanceToNow(conversation.lastMessage.createdAt, { 
                    addSuffix: true 
                  })
                }
              </span>
            </div>
            {conversation.lastMessage && (
              <p className="text-sm text-gray-600 truncate">
                {conversation.lastMessage.content}
              </p>
            )}
            {conversation.unreadCount > 0 && (
              <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-medium text-white bg-blue-600 rounded-full">
                {conversation.unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}