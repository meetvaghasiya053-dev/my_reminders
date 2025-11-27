import { useState, useEffect } from "react";

interface Birthday {
  id: string;
  name: string;
  date: string;
  photo?: string;
  message?: string;
}

export const TodayPage = () => {
  const [todayBirthdays, setTodayBirthdays] = useState<Birthday[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const birthdays: Birthday[] = JSON.parse(localStorage.getItem("birthdays") || "[]");
      const today = new Date();
      const todayMonth = today.getMonth();
      const todayDate = today.getDate();
      
      const filtered = birthdays.filter(b => {
        const bday = new Date(b.date);
        return bday.getMonth() === todayMonth && bday.getDate() === todayDate;
      });
      
      setTodayBirthdays(filtered);
      setLoading(false);
    }, 500);
  }, []);

  return (
    <div className="min-vh-100 w-100 py-5 px-3 px-md-4">
      <h2 className="display-4 fw-bold text-center mb-5 animate-bounce-slow" style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(to right, #ec4899, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        🎂 Today's Birthdays 🎉
      </h2>
      <div className="container" style={{ maxWidth: '64rem' }}>
        {loading ? (
          <div className="d-flex flex-column align-items-center justify-content-center py-5">
            <div className="loader" style={{ width: '40px', height: '40px', borderWidth: '4px', borderTopColor: '#ec4899' }}></div>
            <p className="mt-4 fw-semibold" style={{ color: '#9333ea' }}>Loading...</p>
          </div>
        ) : todayBirthdays.length === 0 ? (
          <div className="text-center py-5">
            <p className="h3 fw-bold" style={{ color: '#9333ea' }}>🎈 No birthdays today!</p>
            <p className="text-muted mt-2">Check back tomorrow</p>
          </div>
        ) : (
          <div className="row g-4">
            {todayBirthdays.map((birthday, index) => (
              <div key={birthday.id} className="col-12 col-md-6 col-lg-4">
                <div className="card border-4 shadow-lg h-100 animate-slide-up hover-scale" style={{ animationDelay: `${index * 0.1}s`, borderColor: '#f9a8d4', background: 'linear-gradient(135deg, #fce7f3, #f3e8ff)' }}>
                  <div className="card-body text-center p-4">
                    <div className="position-relative mb-3">
                      {birthday.photo ? (
                        <img src={birthday.photo} alt={birthday.name} className="rounded-circle border border-4 shadow-lg mx-auto d-block" style={{ width: '10rem', height: '10rem', objectFit: 'cover', borderColor: '#fde047' }} />
                      ) : (
                        <div className="rounded-circle border border-4 shadow-lg mx-auto d-flex align-items-center justify-content-center" style={{ width: '10rem', height: '10rem', background: 'linear-gradient(to bottom right, #f9a8d4, #c084fc)', fontSize: '5rem', borderColor: '#fde047' }}>
                          🎂
                        </div>
                      )}
                      <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ pointerEvents: 'none' }}>
                        <span className="animate-pulse-slow" style={{ fontSize: '3rem' }}>🎉</span>
                      </div>
                    </div>
                    <h3 className="h4 fw-bold mb-2" style={{ color: '#ec4899' }}>{birthday.name}</h3>
                    <p className="fw-semibold mb-3" style={{ color: '#9333ea' }}>🎂 Happy Birthday! 🎉</p>
                    {birthday.message && (
                      <div className="alert alert-light border-2 mb-0" style={{ borderColor: '#f9a8d4' }}>
                        <p className="small mb-0 text-muted">💌 {birthday.message}</p>
                      </div>
                    )}
                  </div>
                  <div className="card-footer text-center py-3" style={{ background: 'linear-gradient(to right, #fce7f3, #f3e8ff)', borderTop: '2px solid #f9a8d4' }}>
                    <span className="fw-bold" style={{ color: '#7c3aed' }}>🎈 Celebrate Today! 🎈</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
