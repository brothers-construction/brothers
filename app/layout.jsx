import './globals.css';

export const metadata = {
  title: 'Brothers | Construction & Interiors',
  description:
    "Patna's premier bespoke architectural, turnkey construction, and luxury interior design studio. Crafting generational landmarks across Bihar.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
