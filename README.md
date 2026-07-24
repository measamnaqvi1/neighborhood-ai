# Neighborhood AI 🏠

An AI-powered neighborhood discovery tool that helps people relocating to new cities understand neighborhoods, find the right place to live, and discover what makes each area unique.

## Features

- 🤖 **AI Chat Assistant** - Natural conversation about neighborhoods
- 🏘️ **Personalized Recommendations** - Get tailored suggestions based on your needs
- 🏠 **Live Listings** - See available apartments by neighborhood
- ❤️ **Save Favorites** - Heart listings you like
- 🔍 **Neighborhood Insights** - Learn about cost, vibe, commute, and community

## How to Use

1. Tell the AI about your move (city, budget, lifestyle preferences)
2. Get personalized neighborhood recommendations
3. Browse listings on the right sidebar
4. Switch neighborhoods to see different listings
5. Save favorites by clicking the heart icon

## Getting Started Locally

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repo (or download the files)
git clone https://github.com/YOUR-USERNAME/neighborhood-ai.git
cd neighborhood-ai

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Setup

You'll need a Claude API key to run this locally:

1. Get your API key from [console.anthropic.com](https://console.anthropic.com)
2. Create a `.env.local` file in the root directory:

```
NEXT_PUBLIC_CLAUDE_API_KEY=your_api_key_here
```

> ⚠️ **Note**: Never commit your API key. It's listed in `.gitignore` for safety.

## Deployment to Vercel

This project is optimized for Vercel deployment:

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and import your GitHub repo
4. Add your Claude API key in Environment Variables:
   - `NEXT_PUBLIC_CLAUDE_API_KEY`: your_api_key
5. Click "Deploy"

Your app will be live in seconds!

## Tech Stack

- **Frontend**: React 18 + Next.js 14
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI**: Claude API (Anthropic)
- **Deployment**: Vercel

## Project Structure

```
.
├── app/
│   ├── components/
│   │   └── NeighborhoodAI.js    # Main component
│   ├── layout.js                 # Root layout
│   ├── page.js                   # Home page
│   └── globals.css               # Global styles
├── package.json
├── next.config.js
└── tailwind.config.js
```

## Future Enhancements

- [ ] Real estate API integration (Zillow, Redfin)
- [ ] Google Maps integration
- [ ] School ratings & safety data
- [ ] Cost of living calculator
- [ ] Transit/commute analysis
- [ ] User accounts & saved searches
- [ ] Mobile app version

## Contributing

Contributions are welcome! Feel free to submit PRs for bugs or feature requests.

## License

MIT License - feel free to use this for personal or commercial projects.

## Support

For issues or questions, open a GitHub issue or contact the maintainer.

---

**Happy house hunting! 🏡**
