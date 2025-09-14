import React, { useState, useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';

const Toast = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const handleShowToast = (event: CustomEvent) => {
      setMessage(event.detail.message);
      setIsVisible(true);
      
      // Auto hide after 3 seconds
      setTimeout(() => {
        setIsVisible(false);
      }, 3000);
    };

    window.addEventListener('showToast', handleShowToast as EventListener);
    
    return () => {
      window.removeEventListener('showToast', handleShowToast as EventListener);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-sm">
      <div className="bg-primary text-background rounded-lg shadow-gold-lg p-4 flex items-center space-x-3">
        <CheckCircle className="w-5 h-5 flex-shrink-0" />
        <p className="font-inter font-medium flex-1">{message}</p>
        <button
          onClick={() => setIsVisible(false)}
          className="text-background hover:text-gray-200 transition-colors duration-200"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Toast;