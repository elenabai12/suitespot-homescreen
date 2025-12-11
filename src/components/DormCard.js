import React from "react";
import { Star, GraduationCap } from "lucide-react";
import "./DormCard.css";

export default function DormCard({
  name,
  description,
  rating,
  reviews,
  image,
  university,
  universityColor = "indigo", // Default to indigo
  amenityIcon,
  amenityLabel,
}) {
  
  // Helper to determine class based on prop
  const badgeClass = universityColor === "pink" ? "badge-pink" : "badge-indigo";
  const iconColorClass = universityColor === "pink" ? "icon-pink" : "icon-indigo";

  return (
    <div className="dorm-card">
      {/* Image Container */}
      <div className="card-image-wrapper">
        <img src={image} alt={name} className="card-image" />

        {/* University Badge (Top Left) */}
        <div className="university-badge">
          <GraduationCap className={`uni-icon ${iconColorClass}`} size={14} />
          <span className={`uni-name ${iconColorClass}`}>{university}</span>
        </div>

        {/* Rating Badge (Bottom Right) */}
        <div className="rating-badge">
          <Star className="star-icon" size={14} fill="#facc15" />
          <span className="rating-score">{rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="card-content">
        {/* Title */}
        <h3 className="card-title">{name}</h3>

        {/* Description */}
        <p className="card-description">{description}</p>

        {/* Footer */}
        <div className="card-footer">
          <div className="amenity-group">
            {/* Render the icon passed as a prop */}
            <span className="amenity-icon-wrapper">{amenityIcon}</span>
            <span className="amenity-label">{amenityLabel}</span>
          </div>
          
          <button className="reviews-btn">
            {reviews} reviews
          </button>
        </div>
      </div>
    </div>
  );
}