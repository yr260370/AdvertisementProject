import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";

function AdForm({ open, onClose, onSubmit, areaNumber }) {
  const [title, setTitle] = useState("");
  const [packageType, setPackageType] = useState(1); // ברירת מחדל - חבילת ניסיון
  const [image, setImage] = useState(null);

  const handleSubmit = () => {
    // ולידציה
    if (!title.trim()) {
      alert("יש להזין נושא לפרסומת");
      return;
    }
    
    if (!packageType) {
      alert("יש לבחור חבילת פרסום");
      return;
    }
    
    if (!image) {
      alert("יש לבחור תמונה");
      return;
    }

    const adData = {
      title: title.trim(),
      numOfArea: areaNumber,
      imgUrl: image,
      client: { email: localStorage.getItem("userEmail") },
      adPackage: { idPackage: parseInt(packageType) },
    };
    
    console.log("שולח נתונים:", adData);
    
    // קריאה לפונקציה עם טיפול בשגיאות
    onSubmit(adData).catch(error => {
      console.error("שגיאה בפרסום:", error);
    });
    
    // איפוס הטופס
    setTitle("");
    setPackageType(1);
    setImage(null);
  };

  const handleClose = () => {
    // איפוס הטופס בעת סגירה
    setTitle("");
    setPackageType(1);
    setImage(null);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle>יצירת פרסומת חדשה </DialogTitle>
      <DialogContent>
        <div style={{ marginTop: "15px" }}>
          <p><strong>בחר תמונה:</strong></p>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {["KARICATURA.png", "tower.png", "floewrs.png", "nof.jpg", "roses.png"].map((img) => (
              <img
                key={img}
                src={`${process.env.PUBLIC_URL}/images/${img}`}
                alt={img}
                style={{
                  width: "100px",
                  height: "100px",
                  objectFit: "cover",
                  borderRadius: "6px",
                  cursor: "pointer",
                  border: image === img ? "3px solid blue" : "1px solid #ccc",
                }}
                onClick={() => setImage(img)}
              />
            ))}
          </div>
        </div>

        <div style={{ marginTop: "20px" }}>
          <p><strong>או העלה תמונה משלך:</strong></p>
          <Button
            variant="outlined"
            component="label"
            style={{ marginBottom: "10px" }}
          >
            בחר קובץ
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  if (file.size > 5 * 1024 * 1024) {
                    console.error("הקובץ גדול מדי");
                    return;
                  }
                  if (!file.type.startsWith('image/')) {
                    console.error("יש לבחור קובץ תמונה");
                    return;
                  }
                  const reader = new FileReader();
                  reader.onload = (event) => {
                    setImage(event.target.result);
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
          </Button>
        </div>



        <TextField
          fullWidth
          margin="normal"
          label="נושא הפרסומת"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          variant="outlined"
          placeholder="הזן כותרת לפרסומת..."
        />

        <TextField
          select
          fullWidth
          margin="normal"
          label="בחר חבילת פרסום"
          value={packageType}
          onChange={(e) => setPackageType(parseInt(e.target.value))}
          variant="outlined"
        >
          <MenuItem value={1}>חבילת ניסיון – 5 כניסות / 2 ימים</MenuItem>
          <MenuItem value={2}>חבילה בסיסית – 10 כניסות / 7 ימים</MenuItem>
          <MenuItem value={3}>חבילה פרימיום – 30 כניסות / 14 ימים</MenuItem>
        </TextField>
      </DialogContent>
      
      <DialogActions sx={{ display: "block", width: "95%", alignItems: "center", margin: "0 auto" }}>
        <Button 
          onClick={handleSubmit} 
          variant="contained" 
          fullWidth 
          sx={{ mt: 2, width: "100%" }}
        >
          פרסם עכשיו
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AdForm;