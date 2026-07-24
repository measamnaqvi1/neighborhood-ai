import './globals.css';

export const metadata = {
  title: 'Neighborhood AI',
  description: 'AI-powered neighborhood discovery for relocating',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
