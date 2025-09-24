import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Trash2, Recycle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi! I'm your AI Waste Assistant 🤖 Ask me anything about waste segregation!",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const wasteKnowledge = {
    'plastic bottle': { bin: 'Blue (Dry Waste)', type: 'dry', tip: 'Clean and remove labels before disposal' },
    'food waste': { bin: 'Green (Wet Waste)', type: 'wet', tip: 'Compost at home if possible' },
    'newspaper': { bin: 'Blue (Dry Waste)', type: 'dry', tip: 'Keep it clean and dry' },
    'battery': { bin: 'E-Waste Collection Center', type: 'ewaste', tip: 'Never throw in regular bins' },
    'glass bottle': { bin: 'Blue (Dry Waste)', type: 'dry', tip: 'Clean thoroughly before disposal' },
    'banana peel': { bin: 'Green (Wet Waste)', type: 'wet', tip: 'Great for composting' },
    'mobile phone': { bin: 'E-Waste Collection Center', type: 'ewaste', tip: 'Data wipe before disposal' },
    'cardboard': { bin: 'Blue (Dry Waste)', type: 'dry', tip: 'Flatten boxes to save space' },
    'vegetable peels': { bin: 'Green (Wet Waste)', type: 'wet', tip: 'Perfect for home composting' },
    'laptop': { bin: 'E-Waste Collection Center', type: 'ewaste', tip: 'Remove personal data first' }
  };

  const quickSuggestions = [
    'Where to throw plastic bottle?',
    'How to dispose batteries?',
    'What is wet waste?',
    'E-waste collection centers near me'
  ];

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check for specific waste items
    for (const [item, info] of Object.entries(wasteKnowledge)) {
      if (lowerMessage.includes(item)) {
        return `${item.charAt(0).toUpperCase() + item.slice(1)} should go in: **${info.bin}**\n\n💡 Tip: ${info.tip}`;
      }
    }

    // General responses
    if (lowerMessage.includes('wet waste') || lowerMessage.includes('green bin')) {
      return "🟢 **Wet Waste (Green Bin)** includes:\n• Food scraps & leftovers\n• Fruit & vegetable peels\n• Tea bags & coffee grounds\n• Flowers & leaves\n\n💡 These decompose naturally and can be composted!";
    }
    
    if (lowerMessage.includes('dry waste') || lowerMessage.includes('blue bin')) {
      return "🔵 **Dry Waste (Blue Bin)** includes:\n• Plastic bottles & containers\n• Paper & cardboard\n• Metal cans\n• Glass items\n• Clean packaging\n\n♻️ These can be recycled into new products!";
    }
    
    if (lowerMessage.includes('e-waste') || lowerMessage.includes('electronic')) {
      return "🟠 **E-Waste** includes:\n• Old phones & laptops\n• Batteries\n• LED bulbs\n• Electronic appliances\n\n⚠️ Take to designated E-waste collection centers. Never dispose in regular bins!";
    }

    if (lowerMessage.includes('compost')) {
      return "🌱 **Home Composting Tips:**\n• Mix wet waste with dry leaves\n• Keep the compost moist but not soggy\n• Turn it every few days\n• Ready compost in 2-3 months!\n\n🏡 Great for garden plants and reduces waste!";
    }

    if (lowerMessage.includes('collection') || lowerMessage.includes('schedule')) {
      return "🚛 **Collection Schedule:**\n• Wet waste: Daily (morning)\n• Dry waste: Alternate days\n• E-waste: Monthly collection drives\n\n📱 Check the truck tracking feature for real-time updates!";
    }

    // Default responses
    const defaultResponses = [
      "I can help you with waste segregation! Try asking 'Where should I put plastic bottles?' or 'What is wet waste?'",
      "Ask me about specific items like 'battery disposal' or 'food waste segregation'. I'm here to help! 🗑️♻️",
      "Not sure about that, but I can help with waste classification! Try mentioning a specific item you want to dispose of.",
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: Date.now() + 1,
        text: generateBotResponse(inputText),
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handleQuickSuggestion = (suggestion: string) => {
    setInputText(suggestion);
  };

  const formatMessageText = (text: string) => {
    // Convert markdown-style bold to HTML
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  };

  return (
    <div className="min-h-screen pb-20 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-md mx-auto h-screen flex flex-col">
        {/* Header */}
        <div className="p-4 glass-card rounded-b-2xl border-0 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground">AI Waste Assistant</h1>
              <p className="text-sm text-muted-foreground">
                {isTyping ? 'Typing...' : 'Online • Eco-friendly'}
              </p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.sender === 'bot' && (
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    <Bot className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              )}
              
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.sender === 'user'
                    ? 'bg-primary text-primary-foreground ml-auto'
                    : 'glass-card bg-card/80 text-card-foreground'
                }`}
              >
                <p 
                  className="text-sm leading-relaxed whitespace-pre-line"
                  dangerouslySetInnerHTML={{ __html: formatMessageText(message.text) }}
                />
                <p className="text-xs opacity-70 mt-1">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              
              {message.sender === 'user' && (
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarFallback className="bg-muted text-muted-foreground">
                    <User className="w-4 h-4" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          
          {isTyping && (
            <div className="flex gap-3">
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  <Bot className="w-4 h-4" />
                </AvatarFallback>
              </Avatar>
              <div className="glass-card bg-card/80 rounded-2xl px-4 py-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestions */}
        {messages.length <= 1 && (
          <div className="p-4 space-y-3">
            <p className="text-sm text-muted-foreground text-center">Quick questions:</p>
            <div className="flex flex-wrap gap-2">
              {quickSuggestions.map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickSuggestion(suggestion)}
                  className="text-xs h-8 glass-card border-0"
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 glass-card rounded-t-2xl border-0 shadow-lg">
          <div className="flex gap-2">
            <Input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about waste disposal..."
              className="flex-1 border-0 bg-muted/50"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputText.trim()}
              size="icon"
              className="bg-primary hover:bg-primary/90 rounded-full"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;