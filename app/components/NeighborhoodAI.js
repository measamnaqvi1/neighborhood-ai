'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, MapPin, Loader, Heart, Sparkles } from 'lucide-react';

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

// Which neighborhoods belong to which city, and a short vibe description for each
const CITY_NEIGHBORHOODS = {
  austin: {
    label: 'Austin',
    neighborhoods: {
      'Austin Downtown': 'the tech and nightlife hub — highrises, offices, and entertainment all walkable from each other',
      'East Austin': 'an up-and-coming, artsy area with murals, local coffee shops, and more affordable rent',
    },
  },
  nyc: {
    label: 'New York City',
    neighborhoods: {
      'East Williamsburg': 'industrial-chic and artsy, popular with creatives, with easy L-train access to Manhattan',
      'Park Slope': 'a leafy, historic brownstone neighborhood near Prospect Park, great for families and walkability',
    },
  },
  denver: {
    label: 'Denver',
    neighborhoods: {
      'Denver LoDo': 'a walkable brick-warehouse district downtown, close to breweries, restaurants, and the ballpark',
    },
  },
};

const CITY_ALIASES = [
  { keywords: ['austin'], city: 'austin' },
  { keywords: ['new york', 'nyc', 'brooklyn', 'williamsburg', 'park slope', 'manhattan'], city: 'nyc' },
  { keywords: ['denver', 'lodo', 'colorado'], city: 'denver' },
];

const LIFESTYLE_TAGS = [
  { keywords: ['tech', 'startup', 'engineer', 'software'], label: 'tech scene', note: 'close to offices and a strong tech crowd' },
  { keywords: ['nightlife', 'bar', 'party', 'going out'], label: 'nightlife', note: 'plenty of bars, restaurants, and things open late' },
  { keywords: ['family', 'kid', 'school'], label: 'family-friendly living', note: 'quieter streets and easy access to parks' },
  { keywords: ['quiet', 'calm', 'peaceful'], label: 'a quieter pace', note: 'residential streets away from the busiest strips' },
  { keywords: ['outdoor', 'nature', 'hiking', 'park'], label: 'outdoor access', note: 'nearby parks and green space' },
  { keywords: ['walkable', 'walk', 'no car', 'transit', 'subway'], label: 'walkability', note: 'errands and transit within walking distance' },
  { keywords: ['pet', 'dog', 'cat'], label: 'pet-friendliness', note: 'pet-friendly buildings and nearby green space' },
  { keywords: ['art', 'creative', 'music', 'culture'], label: 'arts & culture', note: 'a strong creative and music scene' },
];

function detectCity(text) {
  for (const { keywords, city } of CITY_ALIASES) {
    if (keywords.some((k) => text.includes(k))) return city;
  }
  return null;
}

function detectBudget(text) {
  const match = text.match(/\$?\s?(\d{3,5})(?:\s?\/?\s?(?:mo|month))?/);
  return match ? parseInt(match[1], 10) : null;
}

function detectLifestyle(text) {
  return LIFESTYLE_TAGS.filter(({ keywords }) => keywords.some((k) => text.includes(k)));
}

// Builds a locally-simulated assistant reply — no network call, no API key needed.
function generateDemoResponse(userMessage, context) {
  const text = userMessage.toLowerCase();
  const city = detectCity(text) || context.city;
  const budget = detectBudget(text) || context.budget;
  const lifestyle = detectLifestyle(text);
  const allLifestyle = [...context.lifestyle, ...lifestyle.filter((l) => !context.lifestyle.includes(l))];

  if (!city) {
    return {
      text: "I'd love to help! Which city are you moving to? (I've got sample data for Austin, New York City, and Denver in this demo.)",
      context: { city, budget, lifestyle: allLifestyle, neighborhood: context.neighborhood },
      neighborhood: null,
    };
  }

  const cityInfo = CITY_NEIGHBORHOODS[city];
  const neighborhoodNames = Object.keys(cityInfo.neighborhoods);
  const isNewCity = context.city !== city;

  let lines = [];

  if (isNewCity) {
    lines.push(`${cityInfo.label} is a great choice! 🎉 Here's a quick rundown of the neighborhoods I'd look at:`);
    neighborhoodNames.forEach((name) => {
      lines.push(`• **${name}** — ${cityInfo.neighborhoods[name]}`);
    });
  }

  let pickedNeighborhood = context.neighborhood && neighborhoodNames.includes(context.neighborhood)
    ? context.neighborhood
    : neighborhoodNames[0];

  if (allLifestyle.length > 0) {
    const notes = allLifestyle.map((l) => l.note).join(' and ');
    lines.push(`Since you mentioned ${allLifestyle.map((l) => l.label).join(', ')}, I'd lean toward a spot with ${notes}.`);
    if (city === 'austin' && allLifestyle.some((l) => l.label === 'tech scene')) pickedNeighborhood = 'Austin Downtown';
    if (city === 'austin' && allLifestyle.some((l) => ['arts & culture', 'a quieter pace'].includes(l.label))) pickedNeighborhood = 'East Austin';
    if (city === 'nyc' && allLifestyle.some((l) => ['family-friendly living', 'outdoor access'].includes(l.label))) pickedNeighborhood = 'Park Slope';
    if (city === 'nyc' && allLifestyle.some((l) => ['arts & culture', 'nightlife'].includes(l.label))) pickedNeighborhood = 'East Williamsburg';
  }

  // A neighborhood named directly in the message always wins over lifestyle inference.
  const namedNeighborhood = neighborhoodNames.find((name) => text.includes(name.toLowerCase()));
  if (namedNeighborhood) pickedNeighborhood = namedNeighborhood;

  const isCompareRequest = text.includes('compar') && neighborhoodNames.length > 1;
  const newContext = { city, budget, lifestyle: allLifestyle, neighborhood: pickedNeighborhood };

  if (isCompareRequest) {
    const other = neighborhoodNames.find((n) => n !== pickedNeighborhood) || neighborhoodNames[0];
    const a = LISTINGS_DB[pickedNeighborhood] || [];
    const b = LISTINGS_DB[other] || [];
    const avg = (arr) => Math.round(arr.reduce((sum, l) => sum + l.price, 0) / arr.length);
    lines.push(
      `Here's how they stack up:\n\n` +
      `• **${pickedNeighborhood}** — ${cityInfo.neighborhoods[pickedNeighborhood]}. Avg rent ~$${avg(a)}/mo.\n` +
      `• **${other}** — ${cityInfo.neighborhoods[other]}. Avg rent ~$${avg(b)}/mo.`
    );
    lines.push(`Switch the dropdown on the right to flip between their listings.`);
    return { text: lines.join('\n\n'), context: newContext, neighborhood: pickedNeighborhood };
  }

  const listings = LISTINGS_DB[pickedNeighborhood] || [];
  if (budget) {
    const fitting = listings.filter((l) => l.price <= budget);
    lines.push(
      fitting.length > 0
        ? `With a budget around $${budget}/month, ${fitting.length} of ${listings.length} listings in **${pickedNeighborhood}** fit — check the sidebar on the right.`
        : `Heads up: at $${budget}/month, listings in **${pickedNeighborhood}** are a bit of a stretch (they start around $${Math.min(...listings.map((l) => l.price))}). Want me to point you to the more affordable neighborhood instead?`
    );
  } else {
    lines.push(`I've pulled up listings for **${pickedNeighborhood}** on the right — let me know your budget and I can narrow it down further.`);
  }

  if (neighborhoodNames.length > 1 && !isNewCity) {
    const other = neighborhoodNames.find((n) => n !== pickedNeighborhood);
    lines.push(`Want to compare with ${other}? Just ask, or pick it from the dropdown.`);
  }

  return {
    text: lines.join('\n\n'),
    context: newContext,
    neighborhood: pickedNeighborhood,
  };
}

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
  const [conversationContext, setConversationContext] = useState({ city: null, budget: null, lifestyle: [], neighborhood: null });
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, {
      role: 'user',
      content: userMessage,
      id: prev.length
    }]);

    setLoading(true);
    // Simulated "thinking" delay so the demo feels alive, then respond locally — no API call.
    await new Promise((resolve) => setTimeout(resolve, 500));
    const { text, context, neighborhood } = generateDemoResponse(userMessage, conversationContext);
    setConversationContext(context);
    if (neighborhood) setSelectedNeighborhood(neighborhood);
    setMessages(prev => [...prev, {
      role: 'assistant',
      content: text,
      id: prev.length
    }]);
    setLoading(false);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white p-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin size={24} />
            <div>
              <h1 className="text-xl font-semibold">Neighborhood AI</h1>
              <p className="text-blue-100 text-sm">Discover your next home</p>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-white/15 px-3 py-1 rounded-full text-xs font-medium">
            <Sparkles size={14} />
            Demo mode — no API key needed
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
