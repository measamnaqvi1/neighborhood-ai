import React, { useState, useRef, useEffect } from 'react';
import { Send, MapPin, Loader, Heart, MapIcon, DollarSign, Home } from 'lucide-react';

// Sample listings data by neighborhood
const LISTINGS_DB = {
  'East Williamsburg': [
    { id: 1, price: 1850, beds: 1, baths: 1, address: '427 Graham Ave', neighborhood: 'East Williamsburg', image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', rating: 4.8, feature: 'Loft style, exposed brick' },
    { id: 2, price: 2200, beds: 2, baths: 1, address: '511 Meeker Ave', neighborhood: 'East Williamsburg', image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', rating: 4.6, feature: 'Modern renovated, rooftop access' },
    { id: 3, price: 1650, beds: 1, baths: 1, address: '345 Bedford Ave', neighborhood: 'East Williamsburg', image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', rating: 4.7, feature: 'Pet friendly, near subway' }
  ],
  'Park Slope': [
    { id: 4, price: 2400, beds: 2, baths: 1.5, address: '786 Prospect Park West', neighborhood: 'Park Slope', image: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', rating: 4.9, feature: 'Park views, historic brownstone' },
    { id: 5, price: 1950, beds: 1, baths: 1, address: '234 7th Ave', neighborhood: 'Park Slope', image: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)', rating: 4.5, feature: 'Walkable to everything' },
  ],
  'Austin Downtown': [
    { id: 6, price: 1650, beds: 1, baths: 1, address: '505 Brazos St', neighborhood: 'Downtown', image: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)', rating: 4.7, feature: 'Modern highrise, gym included' },
    { id: 7, price: 1900, beds: 2, baths: 1, address: '610 Congress Ave', neighborhood: 'Downtown', image: 'linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)', rating: 4.8, feature: 'Tech hub, close to offices' },
    { id: 8, price: 1450, beds: 1, baths: 1, address: '201 East 5th', neighborhood: 'Downtown', image: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)', rating: 4.6, feature: 'Entertainment district' },
  ],
  'East Austin': [
    { id: 9, price: 1300, beds: 1, baths: 1, address: '1200 Webberville Rd', neighborhood: 'East Austin', image: 'linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)', rating: 4.4, feature: 'Up-and-coming, affordable' },
    { id: 10, price: 1600, beds: 2, baths: 1, address: '1500 San Marcos St', neighborhood: 'East Austin', image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', rating: 4.7, feature: 'Artist community, mural culture' },
  ],
  'Denver LoDo': [
    { id: 11, price: 1850, beds: 1, baths: 1, address: '1600 Wazee St', neighborhood: 'LoDo', image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', rating: 4.8, feature: 'Brick warehouse, near breweries' },
    { id: 12, price: 2100, beds: 2, baths: 1.5, address: '1800 Blake St', neighborhood: 'LoDo', image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', rating: 4.9, feature: 'Rooftop views, walkable' },
  ]
};

export default function NeighborhoodAI() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hey! 👋 I'm your neighborhood guide. Tell me about your move, and I'll help you discover the perfect place. What city are you moving to?",
      id: 0
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('East Austin');
  const [favorites, setFavorites] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  const currentListings = LISTINGS_DB[selectedNeighborhood] || LISTINGS_DB['East Austin'];

  const callClaudeAPI = async (userMessage) => {
    try {
      // Build conversation history for context
      const conversationHistory = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      // Add the new user message
      conversationHistory.push({
        role: 'user',
        content: userMessage
      });

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          system: `You are a friendly, knowledgeable neighborhood discovery AI assistant. You help people relocating to new cities understand neighborhoods, find the right place to live, and discover what makes each area unique. 

Your approach:
1. Ask clarifying questions about their move (budget, lifestyle, job location, priorities like schools/nightlife/nature)
2. Listen carefully to their needs and preferences
3. Provide personalized neighborhood recommendations with specific details
4. Explain what makes each neighborhood special
5. Offer practical insights about commute, cost of living, community vibe, amenities
6. Compare neighborhoods when helpful
7. Ask follow-up questions to refine suggestions

Be conversational, friendly, and specific. Use real neighborhood names and characteristics. When someone mentions a city, show enthusiasm about helping them discover it. Provide actionable insights they can actually use when visiting or researching neighborhoods.

If they mention a real city, provide authentic neighborhood recommendations with real details about those areas.`,
          messages: conversationHistory
        })
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      const assistantMessage = data.content[0]?.text || 'I had trouble processing that. Could you tell me more?';
      
      return assistantMessage;
    } catch (error) {
      console.error('Error calling Claude API:', error);
      return "I had trouble connecting. Try again in a moment!";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, {
      role: 'user',
      content: userMessage,
      id: prev.length
    }]);

    // Get AI response
    setLoading(true);
    const aiResponse = await callClaudeAPI(userMessage);
    setMessages(prev => [...prev, {
      role: 'assistant',
      content: aiResponse,
      id: prev.length + 1
    }]);
    setLoading(false);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-4 shadow-lg">
        <div className="flex items-center gap-2">
          <MapPin size={24} />
          <div>
            <h1 className="text-xl font-semibold">Neighborhood AI</h1>
            <p className="text-blue-100 text-sm">Discover your next home</p>
          </div>
        </div>
      </div>

      {/* Main content - two columns */}
      <div className="flex-1 overflow-hidden flex">
        {/* Chat column */}
        <div className="flex flex-col flex-1 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-3 rounded-lg ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-white text-gray-900 border border-gray-200 rounded-bl-none shadow-sm'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-600 px-4 py-3 rounded-lg border border-gray-200 shadow-sm flex items-center gap-2">
                  <Loader size={16} className="animate-spin" />
                  <span className="text-sm">Thinking about neighborhoods...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="bg-white border-t border-gray-200 p-4 shadow-lg">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tell me about your move..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
              >
                <Send size={18} />
              </button>
            </form>
            <p className="text-xs text-gray-500 mt-2">💡 Try: "I'm moving to Austin, love tech scene, budget $1500/mo"</p>
          </div>
        </div>

        {/* Listings sidebar */}
        <div className="w-96 border-l border-gray-200 bg-white flex flex-col">
          {/* Neighborhood selector */}
          <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-teal-50">
            <label className="text-xs font-semibold text-gray-600 block mb-2">SELECT NEIGHBORHOOD</label>
            <select
              value={selectedNeighborhood}
              onChange={(e) => setSelectedNeighborhood(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>East Austin</option>
              <option>Austin Downtown</option>
              <option>East Williamsburg</option>
              <option>Park Slope</option>
              <option>Denver LoDo</option>
            </select>
          </div>

          {/* Listings */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4 space-y-3">
              {currentListings.map((listing) => (
                <div key={listing.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  {/* Image */}
                  <div
                    className="h-32 w-full"
                    style={{ background: listing.image }}
                  />
                  
                  {/* Content */}
                  <div className="p-3">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-lg font-bold text-gray-900">${listing.price.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">/month</p>
                      </div>
                      <button
                        onClick={() => toggleFavorite(listing.id)}
                        className="transition-colors"
                      >
                        <Heart
                          size={18}
                          className={favorites.includes(listing.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}
                        />
                      </button>
                    </div>

                    <p className="text-xs text-gray-600 mb-2">{listing.address}</p>

                    <div className="flex gap-3 text-xs mb-2">
                      <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded">{listing.beds} bed</span>
                      <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded">{listing.baths} bath</span>
                    </div>

                    <p className="text-xs text-gray-600 mb-2">{listing.feature}</p>

                    <div className="flex items-center gap-1 mb-3">
                      <span className="text-xs font-semibold text-amber-600">★ {listing.rating}</span>
                    </div>

                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium py-2 rounded-lg transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Saved count */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <p className="text-xs text-gray-600">
              <Heart size={14} className="inline fill-red-500 text-red-500 mr-1" />
              <span className="font-semibold">{favorites.length} saved</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}