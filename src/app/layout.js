import Script from "next/script";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
                  {/* <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js" /> */}
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
