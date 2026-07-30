import "./globals.css";

export const metadata = {
  title: "INVITYOU — Créez et envoyez de magnifiques invitations",
  description: "Générez des invitations numériques élégantes pour mariages, anniversaires, rendez-vous et plus encore.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
