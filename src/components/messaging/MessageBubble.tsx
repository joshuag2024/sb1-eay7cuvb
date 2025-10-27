import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { format } from 'date-fns';
import { Check, CheckCheck } from 'lucide-react';
import type { Message } from '../../types/message';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const { user } = useAuth();
  const isOwnMessage = message.senderId === user?.id;

  return (
    <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[70%] rounded-lg p-3 ${
          isOwnMessage
            ? 'bg-accent-500 text-white'
            : 'bg-white border'
        }`}
      >
        {/* Message Content */}
        <p className="whitespace-pre-wrap break-words">{message.content}</p>

        {/* Attachments */}
        {message.attachments?.map((attachment) => (
          <div key={attachment.id} className="mt-2">
            {attachment.type === 'image' ? (
              <img
                src={attachment.url}
                alt={attachment.name}
                className="max-w-full rounded-lg"
              />
            ) : (
              <a
                href={attachment.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="truncate">{attachment.name}</span>
              </a>
            )}
          </div>
        ))}

        {/* Timestamp and Status */}
        <div className={`flex items-center gap-1 mt-1 text-xs ${
          isOwnMessage ? 'text-white/80' : 'text-gray-500'
        }`}>
          <span>{format(new Date(message.createdAt), 'HH:mm')}</span>
          {isOwnMessage && (
            message.status === 'read' ? (
              <CheckCheck className="w-4 h-4" />
            ) : (
              <Check className="w-4 h-4" />
            )
          )}
        </div>
      </div>
    </div>
  );
}