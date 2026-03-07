import "./globals.css";

import "@fortawesome/fontawesome-svg-core/styles.css"; // Import the CSS
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false; // Tell Font Awesome to skip adding the CSS automatically


export const metadata = {
  title: "Mini Ecommerce",
  description: "Mini Ecommerce",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
              {children}

      </body>
    </html>
  );
}


