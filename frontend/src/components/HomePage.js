import React, { useState, useEffect, useRef } from "react";
import AdArea from "./AdArea";
import AuthForm from "./AuthForm";
import AdForm from "./AdForm";
import "./HomePage.css";

function HomePage() {
  const [showAuth, setShowAuth] = useState(false);
  const [showAdForm, setShowAdForm] = useState(false);
  const [selectedArea, setSelectedArea] = useState(null);
  const [userEmail, setUserEmail] = useState(null);
  const [ads, setAds] = useState({});
  const [isLoading, setIsLoading] = useState(false);
   const hasIncremented = useRef(false);

  useEffect(() => {
    localStorage.removeItem("userEmail");
    setUserEmail(null);
    loadAllAds();
  }, []);

  useEffect(() => {
    if (!hasIncremented.current) {
      incrementAllViews();
      hasIncremented.current = true;
    }
  }, []);

  const incrementAllViews = async () => {
    try {
      await fetch("http://localhost:8080/api/ads/increment-all", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      console.log("Views updated");
      loadAllAds();
    } catch (err) {
      console.error("Error:", err);
    }
  };

  
  // טעינת פרסומות - עם טיפול נכון בשגיאות
  const loadAllAds = async () => {
    if (isLoading) return; 
    
    setIsLoading(true);
    const newAds = {};
    for (let i = 1; i <= 4; i++) {
      try {
        const res = await fetch(`http://localhost:8080/api/ads/${i}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" }
        });
        
        if (res.ok) {
          // בדיקה אם התגובה באמת מכילה JSON
          const text = await res.text();
          if (text && text.trim() !== "") {
            try {
              const adData = JSON.parse(text);
              if (adData && adData.active !== false) {
                newAds[i] = adData;
              }
            } catch (parseError) {
              console.error(`JSON parsing error for area ${i}:`, parseError);
            }
          }
        } else if (res.status === 204) {
          // אין פרסומת לאזור הזה - זה תקין
          console.log(`No ad for area ${i}`);
        }
      } catch (err) {
        console.error(`Error loading ad for area ${i}:`, err);
      }
    }
    
    setAds(newAds);
    setIsLoading(false);
  };

  const handleRequestPublish = (areaNumber) => {
    setSelectedArea(areaNumber);
    setShowAuth(true);
    setShowAdForm(false);
  };

 
  const handleAdClick = (areaNumber) => {};

  const handleLogin = async (email, password) => {
    try {
      const res = await fetch("http://localhost:8080/api/clients/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      
      if (!res.ok) {
        throw new Error("Login failed");
      }
      
      const data = await res.json();
      if (data.success) {
        localStorage.setItem("userEmail", data.email);
        setUserEmail(data.email);
        setShowAuth(false);
        
        if (selectedArea) {
          setShowAdForm(true);
        }
      } else {
        throw new Error("Login failed");
      }
    } catch (err) {
      throw err;
    }
  };

  const handleRegister = async (email, password) => {
    try {
      const res = await fetch("http://localhost:8080/api/clients/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      
      if (res.ok) {
        return handleLogin(email, password);
      } else {
        throw new Error("Register failed");
      }
    } catch (err) {
      throw err;
    }
  };

  const handleAdSubmit = async (adData) => {
    try {
      const res = await fetch("http://localhost:8080/api/ads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(adData),
      });
      
      if (res.ok) {
        const savedAd = await res.json();
        
        setAds(prev => ({ ...prev, [selectedArea]: savedAd }));
        
        localStorage.removeItem("userEmail");
        setUserEmail(null);
        
        setShowAdForm(false);
        setSelectedArea(null);
        
        console.log("Ad published successfully!");
      } else {
        const errorText = await res.text();
        console.error("Error saving ad:", res.status, errorText);
        throw new Error("Save error");
      }
    } catch (err) {
      console.error("Publishing error:", err);
      throw err; 
    }
  };

  return (
    <div>
      <div className="top-header">
        <h1>לוח פרסום</h1>
        <span>🎯</span>        
      </div>
      
      <div className="grid-container">
        <AdArea 
          areaNumber={1} 
          ad={ads[1]}
          onRequestPublish={handleRequestPublish}
          onAdClick={handleAdClick}
        />
        <AdArea 
          areaNumber={2} 
          ad={ads[2]}
          onRequestPublish={handleRequestPublish}
          onAdClick={handleAdClick}
        />
        <AdArea 
          areaNumber={3} 
          ad={ads[3]}
          onRequestPublish={handleRequestPublish}
          onAdClick={handleAdClick}
        />
        <AdArea 
          areaNumber={4} 
          ad={ads[4]}
          onRequestPublish={handleRequestPublish}
          onAdClick={handleAdClick}
        />
      </div>

      <AuthForm
        open={showAuth}
        onClose={() => {
          setShowAuth(false);
          setSelectedArea(null);
        }}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
      <AdForm
        open={showAdForm}
        onClose={() => {
          setShowAdForm(false);
          setSelectedArea(null);
        }}
        onSubmit={handleAdSubmit}
        areaNumber={selectedArea}
      />
    </div>
  );
}

export default HomePage;