import { useState } from "react";

export const SettingsPage = () => {
  const [loading, setLoading] = useState(false);

  const clearAll = () => {
    if (confirm("🗑️ Delete all birthdays? This cannot be undone!")) {
      setLoading(true);
      setTimeout(() => {
        localStorage.removeItem("birthdays");
        setLoading(false);
        alert("✅ All birthdays cleared!");
      }, 800);
    }
  };

  const enableNotifications = () => {
    if ("Notification" in window) {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          alert("✅ Notifications enabled!");
        }
      });
    } else {
      alert("⚠️ Notifications not supported in this browser");
    }
  };

  return (
    <div className="min-vh-100 w-100 py-5 px-3 px-md-4">
      <h2 className="display-4 fw-bold text-center mb-5 animate-bounce-slow" style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(to right, #ec4899, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        ⚙️ Settings ⚙️
      </h2>
      <div className="container" style={{ maxWidth: '32rem' }}>
        <div className="bg-white rounded-4 border border-4 p-4 p-md-5 shadow-lg animate-slide-up" style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderColor: '#f9a8d4' }}>
          <div className="d-flex flex-column gap-4">
            <div className="rounded-3 border border-3 p-4 shadow hover-scale" style={{ background: 'linear-gradient(to right, #fdf2f8, #f3e8ff)', borderColor: '#f9a8d4' }}>
              <div className="d-flex align-items-start gap-3 mb-3">
                <span style={{ fontSize: '3rem' }}>🔔</span>
                <div className="flex-fill">
                  <p className="h5 fw-bold mb-2" style={{ color: '#7c3aed' }}>Notifications</p>
                  <p className="small text-muted">Enable browser notifications to get reminders for upcoming birthdays</p>
                </div>
              </div>
              <button onClick={enableNotifications}
                className="btn btn-lg w-100 fw-bold rounded-3 shadow d-flex align-items-center justify-content-center gap-2" style={{ background: 'linear-gradient(to right, #ec4899, #a855f7)', border: 'none', color: 'white' }}>
                <span>✅</span> Enable Notifications
              </button>
            </div>
            
            <div className="rounded-3 border border-3 p-4 shadow hover-scale" style={{ background: 'linear-gradient(to right, #fef2f2, #ffedd5)', borderColor: '#fca5a5' }}>
              <div className="d-flex align-items-start gap-3 mb-3">
                <span style={{ fontSize: '3rem' }}>🗑️</span>
                <div className="flex-fill">
                  <p className="h5 fw-bold mb-2" style={{ color: '#dc2626' }}>Clear All Data</p>
                  <p className="small text-muted">Delete all saved birthdays permanently. This action cannot be undone.</p>
                </div>
              </div>
              <button onClick={clearAll} disabled={loading}
                className="btn btn-danger btn-lg w-100 fw-bold rounded-3 shadow d-flex align-items-center justify-content-center gap-2">
                {loading ? <><div className="loader"></div> Clearing...</> : <><span>⚠️</span> Clear All Birthdays</>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
