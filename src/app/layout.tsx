export const metadata = {
  title: "NEXTKART - Smart Technology. Better Prices.",
  description: "Quality-tested refurbished laptops and desktops with warranty across India.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Segoe UI, Roboto, Arial, sans-serif", background: "#fff", color: "#0b1b3a" }}>
        {children}
      </body>
    </html>
  );
}
