import "@fontsource/big-shoulders-display/700";
import "@fontsource/big-shoulders-display/800";
import "@fontsource/big-shoulders-display/900";
import "@fontsource-variable/manrope";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css";
import Providers from "@/components/Providers";
import { getCurrentUser } from "@/lib/server-session";

export const metadata = {
  title: { default: "NexGen Arcade", template: "%s · NexGen Arcade" },
  description: "Buy, claim and publish PC games. Pay by card, EasyPaisa or JazzCash.",
};

export default async function RootLayout({ children }) {
  const user = await getCurrentUser();
  return (
    <html lang="en">
      <body>
        <Providers initialUser={user}>{children}</Providers>
      </body>
    </html>
  );
}
