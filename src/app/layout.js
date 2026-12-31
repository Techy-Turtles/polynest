import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata = {
  title: "Polynest - The Original Configurable Birdhouse",
  "google-site-verification": "1ZBTfubCT8MHC8GaqEQIh3FRfvn_4VfNYHGgtakRwuY"
}

export default function RootLayout({children}) {
  return (<html>
    <body className={montserrat.className}>
      {children}
    </body>
  </html>)
}
