import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Posts app",
  description: "posts app have created next app.",
  keywords:[
    "fake posts app",
    "next.js examples"
  ]
};

export default async function RootLayout({ children }) {
  return (
    <html lang="en" >
      <body>
        <header>
          <nav>
            <ul>
              <li>
                <Link href="/">
                  Home
                </Link> 
              </li>
              <li>
                <Link href="/posts">
                  Posts
                </Link> 
              </li>
            </ul>
          </nav>
        </header>
        
        {children}
      </body>
    </html>
  );
}
