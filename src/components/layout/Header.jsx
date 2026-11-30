import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export const Header = ({ onMenuToggle }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="site-header sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur-xl">
      <div className="container">
        <div className="flex items-center justify-between gap-4 py-3 md:py-4">
          {/* Logo */}
          <Link to="/" className="flex h-12 flex-shrink-0 items-center md:h-14 lg:h-16">
            <img
              src={siteConfig.logo}
              alt="Mangalam"
              className="h-full w-auto max-w-[190px] object-contain md:max-w-[230px]"
            />
          </Link>

          {/* Search Bar - Desktop */}
          <form
            onSubmit={handleSearch}
            className="hidden max-w-xl flex-1 px-5 sm:flex lg:px-10"
          >
            <div className={`flex flex-1 items-center rounded-full border bg-[#faf9f6] transition-all ${
              isSearchFocused ? 'border-primary ring-4 ring-primary/5' : 'border-[#e9e6df] hover:border-primary/30'
            }`}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                placeholder="Search clothing, styles and more"
                className="w-full bg-transparent px-5 py-3 text-sm outline-none placeholder:text-gray-400"
              />
              <button
                type="submit"
                className="mr-1 rounded-full p-2.5 text-primary transition-colors hover:bg-primary hover:text-white"
                aria-label="Search"
              >
                <Search size={18} />
              </button>
            </div>
          </form>

          {/* Right Icons */}
          <div className="flex items-center gap-3 md:gap-5">
            {/* Mobile Search */}
            <button
              onClick={() => navigate('/search')}
              className="rounded-full p-2 text-text-primary transition-colors hover:bg-bg-secondary hover:text-primary sm:hidden"
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            {/* Mobile Menu */}
            <button
              onClick={onMenuToggle}
              className="rounded-full p-2 text-text-primary transition-colors hover:bg-bg-secondary hover:text-primary sm:hidden"
              aria-label="Menu"
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
