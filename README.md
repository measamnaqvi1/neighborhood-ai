# Neighborhood AI 🏠

A neighborhood discovery tool that helps people relocating to new cities understand neighborhoods, find the right place to live, and discover what makes each area unique.

This is a **self-contained demo** — the chat assistant runs entirely in the browser using a local rule-based response engine. There's no API key to configure and no external network calls; it recognizes cities, budgets, and lifestyle keywords you type and reacts with tailored (but simulated) recommendations pulled from the sample listings data.

## Features

- 🤖 **Chat Assistant (Demo Mode)** - Simulated conversation about neighborhoods, no API key required
- 🏘️ **Personalized Recommendations** - Tailored suggestions based on city, budget, and lifestyle keywords
- 🏠 **Sample Listings** - Browse sample apartments by neighborhood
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

No environment variables or API keys are needed — the demo works out of the box.

## Deployment to Vercel

This project is optimized for Vercel deployment:

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and import your GitHub repo
4. Click "Deploy"

No environment variables to configure — your app will be live in seconds!

## Tech Stack

- **Frontend**: React 18 + Next.js 14
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI**: Local rule-based response engine (demo mode, no external API)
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
├── postcss.config.js
└── tailwind.config.js
```

## Future Enhancements

- [ ] Real AI integration via a backend API route (calling a model provider directly from the browser isn't secure — an API key embedded in client code is exposed to anyone who opens dev tools)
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
