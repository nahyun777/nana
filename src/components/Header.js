'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Noto_Sans_KR } from 'next/font/google';

const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginToggle = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  return (
    <header className={`fixed top-0 left-0 w-full p-4 z-20 text-white font-bold ${notoSansKr.className}`}>
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/mypage" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
          <img src="https://picsum.photos/40/40?random=2" alt="Profile" className="w-10 h-10 rounded-full" />
          <span>User123</span>
        </Link>
        <nav>
          <ul className="flex space-x-4 items-center">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li>
              {isLoggedIn ? (
                <Link href="/" onClick={() => setIsLoggedIn(false)} className="hover:underline">
                  로그아웃
                </Link>
              ) : (
                <Link href="/login" onClick={() => setIsLoggedIn(true)} className="hover:underline">
                  로그인
                </Link>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}