'use client';
import { useState } from 'react';
import { Navbar } from '@/components/header/header';

export default function ChatPage() {
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState<Array<{role: string, text: string}>>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;
    
    // Add user message
    setChat(prev => [...prev, { role: 'user', text: message }]);
    setLoading(true);
    
    try {
      const res = await fetch('http://localhost:8000/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      });
      
      const data = await res.json();
      
      // Add AI response
      setChat(prev => [...prev, { role: 'ai', text: data.reply }]);
    } catch (error) {
      console.error('Error:', error);
      setChat(prev => [...prev, { role: 'ai', text: 'Error: Could not get response' }]);
    }
    
    setMessage('');
    setLoading(false);
  };

  return (
    <main>
      <Navbar/> 

       <div className="min-h-screen p-8 max-w-4xl mx-auto mt-[15vh]">
      <h1 className="text-3xl font-bold mb-6">AI Chat</h1>
      
      {/* Chat messages */}
      <div className="space-y-3 mb-6 h-[500px] overflow-y-auto bg-gray-50 p-4 rounded-lg">
        {chat.map((msg, i) => (
          <div 
            key={i} 
            className={`p-3 rounded-lg ${
              msg.role === 'user' 
                ? 'bg-blue-500 text-white ml-auto max-w-[80%]' 
                : 'bg-white border max-w-[80%]'
            }`}
          >
            <div className="font-semibold text-sm mb-1">
              {msg.role === 'user' ? 'You' : 'AI'}
            </div>
            <div>{msg.text}</div>
          </div>
        ))}
        
        {loading && (
          <div className="bg-white border p-3 rounded-lg max-w-[80%]">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && !loading && sendMessage()}
          placeholder="Type your message..."
          className="flex-1 p-3 border rounded-lg"
          disabled={loading}
        />
        <button 
          onClick={sendMessage}
          disabled={loading || !message.trim()}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg disabled:bg-gray-300"
        >
          Send
        </button>
      </div>
    </div>     
    </main>
   
  );
}