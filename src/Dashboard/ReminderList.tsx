import { useState, useEffect } from "react";

interface Birthday {
  id: string;
  name: string;
  date: string;
  photo?: string;
  message?: string;
}

const wishTemplates = [
  "🎉 Happy Birthday {name}! Wishing you a day filled with love and laughter! 🎂",
  "🎈 May all your dreams come true this year, {name}! Happy Birthday! 🎁",
  "🎂 Wishing you the happiest of birthdays, {name}! Enjoy your special day! 🎉",
  "🌟 Happy Birthday {name}! May this year bring you endless joy and success! 🌈",
  "🎊 Cheers to another amazing year, {name}! Happy Birthday! 🥳",
  "🎀 Happy Birthday to the most wonderful person, {name}! 💖"
];

export const ReminderList = () => {
  const [birthdays, setBirthdays] = useState<Birthday[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBirthday, setSelectedBirthday] = useState<Birthday | null>(null);
  
  useEffect(() => {
    setTimeout(() => {
      const stored = JSON.parse(localStorage.getItem("birthdays") || "[]");
      setBirthdays(stored);
      setLoading(false);
    }, 500);
  }, []);

  const deleteBirthday = (id: string) => {
    if (confirm("🗑️ Delete this birthday?")) {
      const updated = birthdays.filter(b => b.id !== id);
      setBirthdays(updated);
      localStorage.setItem("birthdays", JSON.stringify(updated));
    }
  };

  const copyWish = (template: string) => {
    const wish = template.replace("{name}", selectedBirthday?.name || "");
    navigator.clipboard.writeText(wish);
    alert("✅ Wish copied to clipboard!");
  };

  return (
    <div className="min-vh-100 w-100 py-5 px-3 px-md-4">
      <h2 className="display-4 fw-bold text-center mb-5 animate-bounce-slow" style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(to right, #ec4899, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        🎈 Birthday List 🎈
      </h2>
      <div className="container" style={{ maxWidth: '48rem' }}>
        {loading ? (
          <div className="d-flex flex-column align-items-center justify-content-center py-5">
            <div className="loader" style={{ width: '40px', height: '40px', borderWidth: '4px', borderTopColor: '#ec4899' }}></div>
            <p className="mt-4 fw-semibold" style={{ color: '#9333ea' }}>Loading birthdays...</p>
          </div>
        ) : birthdays.length === 0 ? (
          <div className="text-center py-5">
            <p className="h3 fw-bold" style={{ color: '#9333ea' }}>🎂 No birthdays added yet!</p>
            <p className="text-muted mt-2">Add your first birthday to get started</p>
          </div>
        ) : (
          <div className="d-flex flex-column gap-4">
            {birthdays.map((birthday, index) => (
              <div key={birthday.id} style={{ animationDelay: `${index * 0.1}s`, backgroundColor: 'rgba(255, 255, 255, 0.9)', borderColor: '#f9a8d4' }} className="bg-white rounded-3 border border-4 p-4 shadow-lg hover-scale animate-slide-up">
                <div className="d-flex align-items-center gap-3">
                  {birthday.photo ? (
                    <img src={birthday.photo} alt={birthday.name} className="rounded-circle border border-4 shadow flex-shrink-0" style={{ width: '6rem', height: '6rem', objectFit: 'cover', borderColor: '#fde047' }} />
                  ) : (
                    <div className="rounded-circle border border-4 shadow d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: '6rem', height: '6rem', background: 'linear-gradient(to bottom right, #f9a8d4, #c084fc)', fontSize: '3rem', borderColor: '#fde047' }}>
                      🎂
                    </div>
                  )}
                  <div className="flex-fill">
                    <h3 className="h5 fw-bold d-flex align-items-center gap-2 mb-2" style={{ color: '#ec4899' }}>
                      <span>🎉</span> {birthday.name}
                    </h3>
                    <p className="fw-semibold d-flex align-items-center gap-2 mb-2" style={{ color: '#9333ea' }}>
                      <span>🎂</span> {new Date(birthday.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                    {birthday.message && <p className="small text-muted d-flex align-items-start gap-2 mb-0"><span>💌</span> <span>{birthday.message}</span></p>}
                  </div>
                  <div className="d-flex gap-2 flex-shrink-0">
                    <button onClick={() => setSelectedBirthday(birthday)} data-bs-toggle="modal" data-bs-target="#wishModal"
                      className="btn btn-primary rounded-3 fw-bold" style={{ fontSize: '1.2rem', padding: '0.5rem 1rem', background: 'linear-gradient(to right, #ec4899, #a855f7)', border: 'none' }}>
                      🎉 Wish
                    </button>
                    <button onClick={() => deleteBirthday(birthday.id)}
                      className="btn btn-danger rounded-3 fw-bold" style={{ fontSize: '1.5rem', padding: '0.5rem 1rem' }}>
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="modal fade" id="wishModal" tabIndex={-1}>
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-4" style={{ borderColor: '#f9a8d4', background: 'linear-gradient(135deg, #fce7f3, #f3e8ff)' }}>
            <div className="modal-header border-0">
              <h5 className="modal-title fw-bold" style={{ color: '#ec4899' }}>🎉 Birthday Wishes for {selectedBirthday?.name}</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body p-4">
              <div className="row g-3">
                {wishTemplates.map((template, index) => (
                  <div key={index} className="col-12">
                    <div className="card border-3 shadow-sm hover-scale" style={{ borderColor: '#f9a8d4' }}>
                      <div className="card-body p-3">
                        <p className="mb-3 fw-semibold" style={{ color: '#7c3aed' }}>
                          {template.replace("{name}", selectedBirthday?.name || "")}
                        </p>
                        <button onClick={() => copyWish(template)} className="btn btn-sm btn-outline-primary rounded-3 fw-bold">
                          📋 Copy
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
