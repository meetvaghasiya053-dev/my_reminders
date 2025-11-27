import { useState } from "react";

const themes = {
  love: { bg: 'linear-gradient(135deg, #ff6b9d, #ffc3a0)', emoji: '💖', color: '#ff1744' },
  friend: { bg: 'linear-gradient(135deg, #a8edea, #fed6e3)', emoji: '🎉', color: '#00bcd4' },
  family: { bg: 'linear-gradient(135deg, #ffecd2, #fcb69f)', emoji: '👨👩👧👦', color: '#ff6f00' }
};

export const WishPage = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [relation, setRelation] = useState<'love' | 'friend' | 'family'>('friend');
  const [images, setImages] = useState<string[]>([]);
  const [showWish, setShowWish] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages: string[] = [];
      Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newImages.push(reader.result as string);
          if (newImages.length === files.length) {
            setImages(prev => [...prev, ...newImages]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return alert("⚠️ Please fill all fields!");
    setShowWish(true);
  };

  const reset = () => {
    setShowWish(false);
    setName("");
    setMessage("");
    setRelation('friend');
    setImages([]);
  };

  if (showWish) {
    const theme = themes[relation];
    return (
      <div className="min-vh-100 w-100 position-relative overflow-hidden d-flex align-items-center justify-content-center" style={{ background: theme.bg }}>
        {[...Array(20)].map((_, i) => (
          <div key={i} className="confetti" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 2}s` }}></div>
        ))}
        
        <div className="container text-center">
          <div className="animate-scale-in">
            <h1 className="display-1 fw-bold mb-4 animate-bounce-slow" style={{ fontFamily: 'Pacifico, cursive', color: theme.color }}>
              {theme.emoji} Happy Birthday {theme.emoji}
            </h1>
            <h2 className="display-3 fw-bold mb-5" style={{ color: '#fff', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
              {name}!
            </h2>
            
            {images.length > 0 && (
              <div className="row g-4 mb-5">
                {images.map((img, i) => (
                  <div key={i} className="col-6 col-md-3">
                    <div className="animate-scale-in" style={{ animationDelay: `${i * 0.2}s` }}>
                      <img src={img} alt="Memory" className="rounded-4 shadow-lg w-100" style={{ height: '150px', objectFit: 'cover', border: '4px solid white' }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="row g-4 mb-5">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="col-6 col-md-3">
                  <div className="animate-scale-in" style={{ animationDelay: `${(images.length + i) * 0.2}s` }}>
                    <div className="rounded-circle mx-auto shadow-lg" style={{ width: '120px', height: '120px', background: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem' }}>
                      {['🎂', '🎁', '🎈', '🎊'][i - 1]}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="card border-0 shadow-lg mx-auto animate-slide-up" style={{ maxWidth: '600px', background: 'rgba(255,255,255,0.95)' }}>
              <div className="card-body p-5">
                <p className="h4 mb-4" style={{ color: theme.color, fontWeight: 600 }}>
                  {message}
                </p>
                <div className="d-flex gap-3 justify-content-center flex-wrap">
                  <span style={{ fontSize: '3rem' }}>🎉</span>
                  <span style={{ fontSize: '3rem' }}>🎂</span>
                  <span style={{ fontSize: '3rem' }}>🎈</span>
                  <span style={{ fontSize: '3rem' }}>🎁</span>
                </div>
              </div>
            </div>

            <button onClick={reset} className="btn btn-lg mt-5 fw-bold rounded-pill px-5 shadow-lg" style={{ background: '#fff', color: theme.color }}>
              🔄 Create Another Wish
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100 w-100 py-5 px-3 px-md-4">
      <h2 className="display-4 fw-bold text-center mb-5 animate-bounce-slow" style={{ fontFamily: 'Pacifico, cursive', background: 'linear-gradient(to right, #ec4899, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        🎉 Create Birthday Wish 🎂
      </h2>
      
      <div className="container" style={{ maxWidth: '600px' }}>
        <div className="card border-4 shadow-lg animate-slide-up" style={{ borderColor: '#f9a8d4', background: 'rgba(255, 255, 255, 0.9)' }}>
          <div className="card-body p-5">
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="form-label fw-bold d-flex align-items-center gap-2" style={{ color: '#7c3aed' }}>
                  <span style={{ fontSize: '1.5rem' }}>👤</span> Name
                </label>
                <input 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter name"
                  className="form-control form-control-lg rounded-3 border-3"
                  style={{ borderColor: '#f9a8d4' }}
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-bold d-flex align-items-center gap-2" style={{ color: '#7c3aed' }}>
                  <span style={{ fontSize: '1.5rem' }}>💌</span> Birthday Message
                </label>
                <textarea 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your birthday wishes..."
                  className="form-control rounded-3 border-3"
                  rows={4}
                  style={{ borderColor: '#f9a8d4' }}
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-bold d-flex align-items-center gap-2" style={{ color: '#7c3aed' }}>
                  <span style={{ fontSize: '1.5rem' }}>📸</span> Upload Images (Optional)
                </label>
                <input 
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="form-control rounded-3 border-3"
                  style={{ borderColor: '#f9a8d4' }}
                />
                {images.length > 0 && (
                  <div className="d-flex gap-2 mt-3 flex-wrap">
                    {images.map((img, i) => (
                      <img key={i} src={img} alt="Preview" className="rounded-3 shadow" style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
                    ))}
                  </div>
                )}
              </div>

              <div className="mb-4">
                <label className="form-label fw-bold d-flex align-items-center gap-2 mb-3" style={{ color: '#7c3aed' }}>
                  <span style={{ fontSize: '1.5rem' }}>🎨</span> Select Relation & Theme
                </label>
                <div className="d-flex gap-3 flex-wrap">
                  <div className="form-check">
                    <input 
                      type="radio"
                      className="form-check-input"
                      id="love"
                      checked={relation === 'love'}
                      onChange={() => setRelation('love')}
                    />
                    <label className="form-check-label fw-semibold" htmlFor="love">
                      💖 Love
                    </label>
                  </div>
                  <div className="form-check">
                    <input 
                      type="radio"
                      className="form-check-input"
                      id="friend"
                      checked={relation === 'friend'}
                      onChange={() => setRelation('friend')}
                    />
                    <label className="form-check-label fw-semibold" htmlFor="friend">
                      🎉 Friend
                    </label>
                  </div>
                  <div className="form-check">
                    <input 
                      type="radio"
                      className="form-check-input"
                      id="family"
                      checked={relation === 'family'}
                      onChange={() => setRelation('family')}
                    />
                    <label className="form-check-label fw-semibold" htmlFor="family">
                      👨👩👧👦 Family
                    </label>
                  </div>
                </div>
              </div>

              <div className="mb-4 p-3 rounded-3" style={{ background: themes[relation].bg }}>
                <p className="text-center fw-bold mb-0 text-white">Theme Preview: {themes[relation].emoji}</p>
              </div>

              <button type="submit" className="btn btn-lg w-100 fw-bold rounded-3 shadow-lg" style={{ background: 'linear-gradient(to right, #ec4899, #a855f7)', border: 'none', color: 'white' }}>
                🎉 Generate Birthday Wish 🎉
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
