import { useState } from "react";

interface Birthday {
  id: string;
  name: string;
  date: string;
  photo?: string;
  message?: string;
}

export const HomePage = () => {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [photo, setPhoto] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const saveBirthday = () => {
    if (!name || !date) return alert("⚠️ Please fill name and date!");
    setLoading(true);
    setTimeout(() => {
      const birthdays: Birthday[] = JSON.parse(localStorage.getItem("birthdays") || "[]");
      const newBirthday: Birthday = { id: Date.now().toString(), name, date, photo, message };
      birthdays.push(newBirthday);
      localStorage.setItem("birthdays", JSON.stringify(birthdays));
      setName(""); setDate(""); setMessage(""); setPhoto("");
      setLoading(false);
      alert("✅ Birthday saved successfully!");
    }, 800);
  };

  return (
    <div className="min-vh-100 w-100 d-flex flex-column align-items-center py-5 px-3 position-relative overflow-hidden">
      <div className="confetti"></div>
      <div className="confetti"></div>
      <div className="confetti"></div>
      
      <h1 className="display-3 fw-bold text-center mb-3 animate-bounce-slow" style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(to right, #ec4899, #a855f7, #eab308)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        🎉 Happy Birthday 🎂
      </h1>
      <p className="fs-5 fw-semibold mb-5 animate-pulse" style={{ color: '#9333ea' }}>Never Miss a Special Day!</p>

      <div className="w-100 shadow-lg rounded-4 border border-4 p-4 p-md-5 animate-slide-up" style={{ maxWidth: '32rem', backgroundColor: 'rgba(255, 255, 255, 0.9)', borderColor: '#f9a8d4' }}>
        <h2 className="h3 fw-bold text-center mb-4 d-flex align-items-center justify-content-center gap-2" style={{ color: '#ec4899' }}>
          <span>🎈</span> Add Birthday <span>🎈</span>
        </h2>
        <div className="d-flex flex-column gap-4">
          <div>
            <label className="form-label fw-bold d-flex align-items-center gap-2 mb-2" style={{ color: '#7c3aed' }}>
              <span>👤</span> Name
            </label>
            <input value={name} onChange={(e) => setName(e.target.value)}
              placeholder="e.g. John Doe" 
              className="form-control form-control-lg rounded-3 border-2" 
              style={{ borderColor: '#f9a8d4', backgroundColor: '#fdf2f8' }}
            />
          </div>

          <div>
            <label className="form-label fw-bold d-flex align-items-center gap-2 mb-2" style={{ color: '#7c3aed' }}>
              <span>🎂</span> Birthday Date
            </label>
            <input value={date} onChange={(e) => setDate(e.target.value)}
              type="date" 
              className="form-control form-control-lg rounded-3 border-2" 
              style={{ borderColor: '#f9a8d4', backgroundColor: '#fdf2f8' }}
            />
          </div>

          <div>
            <label className="form-label fw-bold d-flex align-items-center gap-2 mb-2" style={{ color: '#7c3aed' }}>
              <span>📸</span> Photo (Optional)
            </label>
            <input onChange={handlePhotoUpload}
              type="file" accept="image/*"
              className="form-control rounded-3 border-2" 
              style={{ borderColor: '#f9a8d4', backgroundColor: '#fdf2f8' }}
            />
            {photo && <img src={photo} alt="Preview" className="mt-3 rounded-circle border border-4 shadow animate-scale-in mx-auto d-block" style={{ width: '6rem', height: '6rem', objectFit: 'cover', borderColor: '#f9a8d4' }} />}
          </div>

          <div>
            <label className="form-label fw-bold d-flex align-items-center gap-2 mb-2" style={{ color: '#7c3aed' }}>
              <span>💌</span> Message (Optional)
            </label>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)}
              placeholder="Birthday wishes..." 
              className="form-control rounded-3 border-2" 
              rows={3}
              style={{ borderColor: '#f9a8d4', backgroundColor: '#fdf2f8' }}
            />
          </div>

          <button onClick={saveBirthday} disabled={loading}
            className="btn btn-lg w-100 py-3 fw-bold rounded-3 shadow d-flex align-items-center justify-content-center gap-2" style={{ background: 'linear-gradient(to right, #ec4899, #a855f7, #eab308)', border: 'none', color: 'white' }}>
            {loading ? <><div className="loader"></div> Saving...</> : <>🎉 Save Birthday 🎉</>}
          </button>
        </div>
      </div>
    </div>
  );
};
