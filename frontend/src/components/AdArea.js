import React from "react";
import "./HomePage.css";

function AdArea({ areaNumber, ad, onRequestPublish, onAdClick }) {
  return (
    <div className="ad-area">
      {ad ? (
        <>
          <img
            src={
              ad.imgUrl?.startsWith("data:")
                ? ad.imgUrl
                : ad.imgUrl 
                  ? `${process.env.PUBLIC_URL}/images/${ad.imgUrl}`
                  : `${process.env.PUBLIC_URL}/images/default.png`
            }
            alt="פרסומת"
            style={{ cursor: "pointer" }}
            onClick={() => onAdClick && onAdClick(areaNumber)}
            onError={(e) => {
              // טיפול בשגיאה ללא הודעות מיותרות למשתמש
              if (!e.target.src.includes('default.png')) {
                e.target.src = `${process.env.PUBLIC_URL}/images/default.png`;
              }
            }}
          />
          {ad.title && <div className="ad-title">{ad.title}</div>}
        </>
      ) : (
        <span
          style={{ fontSize: "18px", fontWeight: "bold", cursor: "pointer" }}
          onClick={() => onRequestPublish(areaNumber)}
        >
          פרסם כאן!
        </span>
      )}
    </div>
  );
}

export default AdArea;