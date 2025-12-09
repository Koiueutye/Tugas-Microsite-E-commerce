
import React from 'react';
import { useUIStore } from '../store/uiStore';
import { CheckCircleIcon, AlertTriangleIcon, InfoIcon, XIcon } from './icons';
import { cn } from '../lib/utils';

const icons = {
  success: <CheckCircleIcon className="h-6 w-6 text-green-400" />,
  error: <AlertTriangleIcon className="h-6 w-6 text-red-400" />,
  warning: <InfoIcon className="h-6 w-6 text-yellow-400" />,
};

export const NotificationHandler: React.FC = () => {
  const { notifications, removeNotification } = useUIStore();

  return (
    <div className="fixed top-24 right-0 z-50 p-4 space-y-3 w-full max-w-sm">
      {notifications.map((notification) => {
        const borderClass = {
            success: 'border-green-500',
            error: 'border-red-500',
            warning: 'border-yellow-500'
        }[notification.type];

        return (
          <div
            key={notification.id}
            className={cn(
              'bg-black/80 backdrop-blur-md rounded-lg shadow-2xl p-4 flex items-start space-x-4 border-l-4 transition-all duration-300 animate-slide-in',
              borderClass
            )}
          >
            <div>{icons[notification.type]}</div>
            <div className="flex-1">
              <p className="text-sm font-medium text-white">{notification.message}</p>
            </div>
            <button onClick={() => removeNotification(notification.id)} className="text-gray-500 hover:text-white">
              <XIcon className="w-5 h-5"/>
            </button>
          </div>
        );
      })}
    </div>
  );
};

// Add keyframes to your index.html style tag if possible, or here as a style component if not.
// For this setup, we will rely on Tailwind's JIT, but for animation, we can add a style tag.
// For simplicity, let's assume a basic fade-in/slide-in animation can be done with classes.
// e.g., in index.html <style> @keyframes slide-in { ... } .animate-slide-in { animation: slide-in ... } </style>
