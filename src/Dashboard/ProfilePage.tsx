import { useState, useEffect } from "react";

export const ProfilePage = () => {
  const [stats, setStats] = useState({ total: 0, upcoming: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const birthdays = JSON.parse(localStorage.getItem("birthdays") || "[]");
      const today = new Date();
      const upcoming = birthdays.filter((b: any) => {
        const bday = new Date(b.date);
        const diff = bday.getTime() - today.getTime();
        return diff > 0 && diff < 30 * 24 * 60 * 60 * 1000;
      }).length;
      setStats({ total: birthdays.length, upcoming });
      setLoading(false);
    }, 500);
  }, []);

  return (
    <div className="min-vh-100 w-100 py-5 px-3 px-md-4">
      <h2 className="display-4 fw-bold text-center mb-5 animate-bounce-slow" style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(to right, #ec4899, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        🎉 Profile 🎉
      </h2>
      <div className="container" style={{ maxWidth: '32rem' }}>
        {loading ? (
          <div className="d-flex flex-column align-items-center justify-content-center py-5">
            <div className="loader" style={{ width: '40px', height: '40px', borderWidth: '4px', borderTopColor: '#ec4899' }}></div>
            <p className="mt-4 fw-semibold" style={{ color: '#9333ea' }}>Loading stats...</p>
          </div>
        ) : (
          <div className="bg-white rounded-4 border border-4 p-4 p-md-5 shadow-lg animate-slide-up" style={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderColor: '#f9a8d4' }}>
            <div className="text-center mb-5">
              <div className="rounded-circle mx-auto d-flex align-items-center justify-content-center shadow-lg animate-pulse-slow" style={{ width: '8rem', height: '8rem', background: 'linear-gradient(to right, #f9a8d4, #c084fc, #fde047)', fontSize: '4rem' }}>
                🎂
              </div>
              <h3 className="h2 fw-bold mt-4" style={{ color: '#ec4899' }}>Birthday Tracker</h3>
              <p className="text-muted mt-2">Keep track of special days</p>
            </div>
            <div className="d-flex flex-column gap-4">
              <div className="rounded-3 border border-3 p-4 shadow hover-scale" style={{ background: 'linear-gradient(to right, #fdf2f8, #fce7f3)', borderColor: '#f9a8d4' }}>
                <div className="d-flex align-items-center gap-3">
                  <span style={{ fontSize: '3rem' }}>🎈</span>
                  <div>
                    <p className="small text-muted fw-medium mb-1">Total Birthdays</p>
                    <p className="h2 fw-bold mb-0" style={{ color: '#7c3aed' }}>{stats.total}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-3 border border-3 p-4 shadow hover-scale" style={{ background: 'linear-gradient(to right, #fefce8, #fef3c7)', borderColor: '#fde047' }}>
                <div className="d-flex align-items-center gap-3">
                  <span style={{ fontSize: '3rem' }}>🔔</span>
                  <div>
                    <p className="small text-muted fw-medium mb-1">Upcoming (30 days)</p>
                    <p className="h2 fw-bold mb-0" style={{ color: '#7c3aed' }}>{stats.upcoming}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
