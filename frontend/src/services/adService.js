const API_URL = "http://localhost:8080/api/ads";

export async function getAdByArea(areaNumber) {
  try {
    // קריאה לפונקציה שגם טוענת וגם מעדכנת את מספר הכניסות
    const res = await fetch(`${API_URL}/show/${areaNumber}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" }
    });
    
    if (res.status === 204 || res.status === 404) {
      return null; // אין פרסומת פעילה או שהיא לא בתוקף יותר
    }

    if (!res.ok) {
      console.error(`HTTP Error: ${res.status}`);
      return null;
    }

    const text = await res.text();
    if (!text || text.trim() === "") {
      return null; // תגובה ריקה - פרסומת לא פעילה יותר
    }

    return JSON.parse(text);

  } catch (err) {
    console.error("שגיאה בשליפת פרסומת:", err);
    return null;
  }
}

export async function createAd(adData) {
  try {
    const res = await fetch(`${API_URL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(adData),
    });
    
    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status}`);
    }
    
    return await res.json();
  } catch (err) {
    console.error("שגיאה ביצירת פרסומת:", err);
    throw err; // זרוק את השגיאה הלאה
  }
}