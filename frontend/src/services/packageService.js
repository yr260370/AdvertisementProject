const API_URL = "http://localhost:8080/api/packages";

// שליפת כל החבילות
export async function getAllPackages() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("שגיאה בשליפת חבילות");
  return await res.json();
}

// שליפת חבילה לפי מזהה
export async function getPackageById(id) {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error("שגיאה בשליפת חבילה");
  return await res.json();
}

// הוספת חבילה חדשה (בדרך כלל למנהל)
export async function createPackage(pkg) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(pkg),
  });
  if (!res.ok) throw new Error("שגיאה ביצירת חבילה");
  return await res.json();
}
