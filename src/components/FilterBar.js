import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, GraduationCap, X } from "lucide-react";
import "./FilterBar.css";

export default function FilterBar({ filters, onFilterChange, onClearAll }) {
  const [activeFilter, setActiveFilter] = useState(null);
  const filterRefs = useRef({});

  const toggleFilter = (filterName) => {
    if (activeFilter === filterName) {
      setActiveFilter(null); // close if clicking the same one
    } else {
      setActiveFilter(filterName); // open new one
    }
  };

  // close dropdown when clicking outside (simple version: close button inside)
  const closeFilter = (e) => {
    e.stopPropagation();
    setActiveFilter(null);
  };

  // update dropdown positions when active filter changes or scrolls
  useEffect(() => {
    const updatePosition = () => {
      if (activeFilter && filterRefs.current[activeFilter]) {
        const buttonElement = filterRefs.current[activeFilter].button;
        const dropdownElement = filterRefs.current[activeFilter].dropdown;
        
        if (buttonElement && dropdownElement) {
          const rect = buttonElement.getBoundingClientRect();
          // For position: fixed, use viewport coordinates directly (no scroll offsets needed)
          dropdownElement.style.top = `${rect.bottom + 8}px`;
          dropdownElement.style.left = `${rect.left}px`;
        }
      }
    };

    updatePosition();
    
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [activeFilter]);

  return (
    <div className="filter-bar-border">
      <div className="filter-bar-container">
        <div className="filter-scroll-area">
          
          {/* School Filter */}
          <div className="filter-group">
            <button 
              ref={(el) => {
                if (!filterRefs.current["School"]) filterRefs.current["School"] = {};
                filterRefs.current["School"].button = el;
              }}
              className={`filter-btn ${activeFilter === "School" ? "active" : ""}`}
              onClick={() => toggleFilter("School")}
            >
              <GraduationCap size={18} />
              <span>School</span>
              <ChevronDown size={18} />
            </button>
            
            {activeFilter === "School" && (
              <div 
                ref={(el) => {
                  if (!filterRefs.current["School"]) filterRefs.current["School"] = {};
                  filterRefs.current["School"].dropdown = el;
                }}
                className="dropdown-menu"
              >
                <div className="dropdown-header">
                  <span>School</span>
                  <X size={16} className="close-icon" onClick={closeFilter} />
                </div>
                <label className="dropdown-item">
                  <span>Barnard</span>
                  <input 
                    type="radio" 
                    name="school" 
                    checked={filters.school === "Barnard"}
                    onChange={() => onFilterChange("school", "Barnard")}
                  />
                </label>
                <label className="dropdown-item">
                  <span>Columbia</span>
                  <input 
                    type="radio" 
                    name="school" 
                    checked={filters.school === "Columbia"}
                    onChange={() => onFilterChange("school", "Columbia")}
                  />
                </label>
              </div>
            )}
          </div>

          {/* Housing Type */}
          <div className="filter-group">
            <button 
              ref={(el) => {
                if (!filterRefs.current["Housing"]) filterRefs.current["Housing"] = {};
                filterRefs.current["Housing"].button = el;
              }}
              className={`filter-btn ${activeFilter === "Housing" ? "active" : ""}`}
              onClick={() => toggleFilter("Housing")}
            >
              <span>Housing Type</span>
              <ChevronDown size={18} className="icon-grey" />
            </button>

            {activeFilter === "Housing" && (
              <div 
                ref={(el) => {
                  if (!filterRefs.current["Housing"]) filterRefs.current["Housing"] = {};
                  filterRefs.current["Housing"].dropdown = el;
                }}
                className="dropdown-menu"
              >
                <div className="dropdown-header">
                  <span>Housing Type</span>
                  <X size={16} className="close-icon" onClick={closeFilter} />
                </div>
                <label className="dropdown-item">
                  <span>Suite style</span>
                  <input 
                    type="radio" 
                    name="housing" 
                    checked={filters.housing === "Suite style"}
                    onChange={() => onFilterChange("housing", "Suite style")}
                  />
                </label>
                <label className="dropdown-item">
                  <span>Corridor style</span>
                  <input 
                    type="radio" 
                    name="housing" 
                    checked={filters.housing === "Corridor style"}
                    onChange={() => onFilterChange("housing", "Corridor style")}
                  />
                </label>
              </div>
            )}
          </div>

          {/* Class Year */}
          <div className="filter-group">
            <button 
              ref={(el) => {
                if (!filterRefs.current["ClassYear"]) filterRefs.current["ClassYear"] = {};
                filterRefs.current["ClassYear"].button = el;
              }}
              className={`filter-btn ${activeFilter === "ClassYear" ? "active" : ""}`}
              onClick={() => toggleFilter("ClassYear")}
            >
              <span>Class Year</span>
              <ChevronDown size={18} className="icon-grey" />
            </button>

            {activeFilter === "ClassYear" && (
              <div 
                ref={(el) => {
                  if (!filterRefs.current["ClassYear"]) filterRefs.current["ClassYear"] = {};
                  filterRefs.current["ClassYear"].dropdown = el;
                }}
                className="dropdown-menu"
              >
                <div className="dropdown-header">
                  <span>Class Year Eligibility</span>
                  <X size={16} className="close-icon" onClick={closeFilter} />
                </div>
                <label className="dropdown-item">
                  <span>First year housing</span>
                  <input 
                    type="radio" 
                    name="year" 
                    checked={filters.year === "First year housing"}
                    onChange={() => onFilterChange("year", "First year housing")}
                  />
                </label>
                <label className="dropdown-item">
                  <span>Upperclassman housing</span>
                  <input 
                    type="radio" 
                    name="year" 
                    checked={filters.year === "Upperclassman housing"}
                    onChange={() => onFilterChange("year", "Upperclassman housing")}
                  />
                </label>
              </div>
            )}
          </div>

          {/* Amenities */}
          <div className="filter-group">
            <button 
              ref={(el) => {
                if (!filterRefs.current["Amenities"]) filterRefs.current["Amenities"] = {};
                filterRefs.current["Amenities"].button = el;
              }}
              className={`filter-btn ${activeFilter === "Amenities" ? "active" : ""}`}
              onClick={() => toggleFilter("Amenities")}
            >
              <span>Amenities</span>
              <ChevronDown size={18} className="icon-grey" />
            </button>

            {activeFilter === "Amenities" && (
              <div 
                ref={(el) => {
                  if (!filterRefs.current["Amenities"]) filterRefs.current["Amenities"] = {};
                  filterRefs.current["Amenities"].dropdown = el;
                }}
                className="dropdown-menu"
              >
                <div className="dropdown-header">
                  <span>Amenities</span>
                  <X size={16} className="close-icon" onClick={closeFilter} />
                </div>
                {["Laundry", "AC", "Kitchen", "Cleaning service", "Common space"].map((item) => (
                  <label key={item} className="dropdown-item">
                    <span>{item}</span>
                    <input 
                      type="checkbox" 
                      checked={filters.amenities.includes(item)}
                      onChange={() => onFilterChange("amenities", item)}
                    />
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Campus Proximity */}
          <div className="filter-group">
            <button 
              ref={(el) => {
                if (!filterRefs.current["Proximity"]) filterRefs.current["Proximity"] = {};
                filterRefs.current["Proximity"].button = el;
              }}
              className={`filter-btn ${activeFilter === "Proximity" ? "active" : ""}`}
              onClick={() => toggleFilter("Proximity")}
            >
              <span>Campus Proximity</span>
              <ChevronDown size={18} className="icon-grey" />
            </button>

            {activeFilter === "Proximity" && (
              <div 
                ref={(el) => {
                  if (!filterRefs.current["Proximity"]) filterRefs.current["Proximity"] = {};
                  filterRefs.current["Proximity"].dropdown = el;
                }}
                className="dropdown-menu"
              >
                <div className="dropdown-header">
                  <span>Campus Proximity</span>
                  <X size={16} className="close-icon" onClick={closeFilter} />
                </div>
                {["On campus", "2 - 5 min walk", "5 - 10 min walk", "10 - 15 min walk"].map((item) => (
                  <label key={item} className="dropdown-item">
                    <span>{item}</span>
                    <input 
                      type="checkbox" 
                      checked={filters.proximity.includes(item)}
                      onChange={() => onFilterChange("proximity", item)}
                    />
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Clear All */}
          <div className="clear-all-container">
            <button className="clear-all-btn" onClick={onClearAll}>
              Clear all
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}