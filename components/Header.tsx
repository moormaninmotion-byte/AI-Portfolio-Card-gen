
import React from 'react';

interface HeaderProps {
    username: string;
}

const Header: React.FC<HeaderProps> = ({ username }) => {
  return (
    <header className="text-center py-8 sm:py-12 bg-gray-900">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
        AI-Powered Portfolio
      </h1>
      <p className="mt-4 text-lg text-gray-400">
        Dynamically generated project cards for <span className="font-semibold text-purple-300">{username}</span>
      </p>
    </header>
  );
};

export default Header;
