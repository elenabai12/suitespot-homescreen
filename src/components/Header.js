import React, { useState } from "react";
import { Search, Edit3, X } from "lucide-react";
import "./Header.css";

export default function Header() {
  const [searchValue, setSearchValue] = useState("");

  const handleClearSearch = () => {
    setSearchValue("");
  };

  return (
    <header className="header-sticky">
      <div className="header-container">
        <div className="header-row">
          
          {/* Logo Section */}
          <div className="logo-group">
            <div className="logo-icon-box">
              <svg width="24" height="28" viewBox="0 0 24 28" fill="none">
                <path
                  d="M3.26 22.75V9.14H7.15V5.25H16.87V13.03H20.76V22.75H12.98V18.86H11.04V22.75H3.26ZM5.2 20.8H7.15V18.86H5.2V20.8ZM5.2 16.92H7.15V14.97H5.2V16.92ZM5.2 13.03H7.15V11.08H5.2V13.03ZM9.09 16.92H11.04V14.97H9.09V16.92ZM9.09 13.03H11.04V11.08H9.09V13.03ZM9.09 9.14H11.04V7.19H9.09V9.14ZM12.98 16.92H14.93V14.97H12.98V16.92ZM12.98 13.03H14.93V11.08H12.98V13.03ZM12.98 9.14H14.93V7.19H12.98V9.14ZM16.87 20.8H18.82V18.86H16.87V20.8ZM16.87 16.92H18.82V14.97H16.87V16.92Z"
                  fill="white"
                />
              </svg>
            </div>
            <div className="logo-text">
              <span className="text-dark">Suite</span>
              <span className="text-primary">Spot</span>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="search-bar-wrapper desktop-only">
            <div className="search-input-container">
              <div className="search-icon-left">
                <Search size={24} color="#94a3b8" />
              </div>
              <input
                type="text"
                placeholder="Search for a dorm..."
                className="search-input"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
              {searchValue && (
                <div className="search-icon-right">
                  <button 
                    className="clear-btn"
                    onClick={handleClearSearch}
                    type="button"
                  >
                    <X size={16} color="#94a3b8" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Search Icon - Mobile */}
          <button className="mobile-search-btn mobile-only">
            <Search size={20} color="#475569" />
          </button>

          {/* Write a Review Button */}
          <button className="review-btn">
            <Edit3 size={18} />
            <span className="btn-text-desktop">Write a Review</span>
            <span className="btn-text-mobile">Review</span>
          </button>

        </div>
      </div>
    </header>
  );
}