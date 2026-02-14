import React, { useState, useEffect, useRef } from 'react';
import { Heart, Music, SkipBack, SkipForward, Play, Pause, Volume2, Camera, Stars, Gift } from 'lucide-react';

// --- ส่วนของการตั้งค่าข้อมูล (แก้ไขตรงนี้!) ---

// 1. ใส่รูปคู่ของคุณตรงนี้ (แนะนำขนาด 4:5 หรือ 1:1)
const MEMORIES = [
  {
    id: 1,
    // เปลี่ยน URL ตรงนี้เป็นรูปของคุณ เช่น '/images/photo1.jpg' หรือ ลิงก์จากเว็บ
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHrjyRC9Zvt33suYVuRRy4Eb2ovPuivmvxYtYD_9NIcg&s=10", 
    caption: "ขอโทษนะที่มาช้า;-;" // คำบรรยายรูป
  },
  {
    id: 2,
    // ใส่รูปที่ 2
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6q1Nvgfg5dGC484M3y_qdLTpVCCoW-NOjc5LKYoR_1SX7d_pLu5-JeEg&s=10",
    caption: "สุขสันต์วันวาเลนไทย์นะ"
  },
  {
    id: 3,
    // ใส่รูปที่ 3
    image: "https://drive.google.com/file/d/1buf2Fz4yaI_B3HfZzF4i3F-MMug1nWsb/view?usp=drivesdk",
    caption: "รักแกเสมอนะครับ❤️"
  }
];

// 2. ข้อความความในใจ (จะแสดงผลแบบพิมพ์ทีละตัวอักษร)
const LOVE_LETTER = [
  "ถึง ปุ๊กปิ๊ก",
  "ขอบคุณสำหรับทุกอย่างที่ผ่านมานะ",
  "ทุกช่วงเวลาที่มีแก มันคือของขวัญที่ดีที่สุดเลยนะ",
  "ปีนี้และปีต่อๆ ไป ก็อยากมีเแกอยู่ด้วยกันแบบนี้",
  "รักนะแกที่สุดเลยนะ! ❤️"
];

export default function ValentineSurprise() {
  const [stage, setStage] = useState(0); // 0: Intro, 1: Gallery, 2: Letter, 3: Question, 4: Success
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [letterIndex, setLetterIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [runAwayCount, setRunAwayCount] = useState(0);

  // Background floating hearts
  const [hearts, setHearts] = useState<Array<{id: number, left: number, delay: number, size: number}>>([]);

  useEffect(() => {
    // สร้างหัวใจลอยพื้นหลัง
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      size: Math.random() * 20 + 10
    }));
    setHearts(newHearts);
  }, []);

  // Typing Effect Logic
  useEffect(() => {
    if (stage === 2) {
      if (letterIndex < LOVE_LETTER.length) {
        if (charIndex < LOVE_LETTER[letterIndex].length) {
          const timeout = setTimeout(() => {
            setTypedText(prev => prev + LOVE_LETTER[letterIndex][charIndex]);
            setCharIndex(prev => prev + 1);
          }, 50);
          return () => clearTimeout(timeout);
        } else {
          // จบประโยค รอแป๊บแล้วขึ้นบรรทัดใหม่
          const timeout = setTimeout(() => {
            setTypedText(prev => prev + "\n");
            setLetterIndex(prev => prev + 1);
            setCharIndex(0);
          }, 800);
          return () => clearTimeout(timeout);
        }
      } else {
         // พิมพ์จบแล้ว รอสักพักแล้วไปหน้าคำถาม
         const timeout = setTimeout(() => {
            setStage(3);
         }, 3000);
         return () => clearTimeout(timeout);
      }
    }
  }, [stage, charIndex, letterIndex]);

  // ฟังก์ชันเลื่อนรูป
  const nextPhoto = () => {
    setCurrentPhoto((prev) => (prev + 1) % MEMORIES.length);
  };

  const prevPhoto = () => {
    setCurrentPhoto((prev) => (prev - 1 + MEMORIES.length) % MEMORIES.length);
  };

  // ฟังก์ชันปุ่มหนี
  const moveNoButton = () => {
    const x = (Math.random() - 0.5) * 200;
    const y = (Math.random() - 0.5) * 200;
    setNoButtonPos({ x, y });
    setRunAwayCount(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-red-100 to-pink-300 overflow-hidden relative font-sans text-slate-800">
      
      {/* CSS Animations */}
      <style jsx global>{`
        @keyframes floatUp {
          0% { transform: translateY(100vh) scale(0.5); opacity: 0; }
          50% { opacity: 0.8; }
          100% { transform: translateY(-20vh) scale(1); opacity: 0; }
        }
        .heart-bg {
          position: absolute;
          bottom: -10vh;
          animation: floatUp 10s linear infinite;
          color: rgba(255, 182, 193, 0.6);
        }
        .fade-in {
          animation: fadeIn 1s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes popIn {
          0% { transform: scale(0); }
          80% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
      `}</style>

      {/* Background Hearts */}
      {hearts.map(h => (
        <Heart 
          key={h.id}
          className="heart-bg pointer-events-none"
          fill="currentColor"
          style={{
            left: `${h.left}%`,
            animationDuration: `${10 + Math.random() * 10}s`,
            animationDelay: `${h.delay}s`,
            width: h.size,
            height: h.size
          }}
        />
      ))}

      {/* Main Container */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        
        {/* STAGE 0: Intro */}
        {stage === 0 && (
          <div className="text-center fade-in bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl max-w-sm w-full border-4 border-pink-200">
            <div className="mb-6 relative">
              <div className="absolute inset-0 bg-pink-400 blur-2xl opacity-20 rounded-full animate-pulse"></div>
              <Gift size={80} className="mx-auto text-pink-500 animate-bounce relative z-10" />
            </div>
            <h1 className="text-3xl font-bold text-pink-600 mb-2">มีความลับจะบอก</h1>
            <p className="text-gray-600 mb-6">เตรียมตัวให้พร้อมนะ...</p>
            <button 
              onClick={() => setStage(1)}
              className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-pink-500/50 transform hover:scale-105 transition-all flex items-center gap-2 mx-auto"
            >
              เปิดดูเลย <Heart fill="white" size={16} />
            </button>
          </div>
        )}

        {/* STAGE 1: Gallery */}
        {stage === 1 && (
          <div className="w-full max-w-md fade-in">
            <div className="bg-white/90 backdrop-blur-md p-4 rounded-3xl shadow-2xl border-2 border-white transform rotate-1">
              <div className="flex justify-between items-center mb-4 px-2">
                <h2 className="text-xl font-bold text-pink-600 flex items-center gap-2">
                  <Camera size={20}/> Our Memories
                </h2>
                <span className="text-xs bg-pink-100 text-pink-600 px-2 py-1 rounded-full">
                  {currentPhoto + 1} / {MEMORIES.length}
                </span>
              </div>
              
              <div className="relative aspect-[4/5] bg-gray-100 rounded-2xl overflow-hidden shadow-inner mb-4 group">
                <img 
                  src={MEMORIES[currentPhoto].image} 
                  alt="Us" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-white font-medium">{MEMORIES[currentPhoto].caption}</p>
                </div>
              </div>

              <p className="text-center text-gray-700 italic mb-4 min-h-[3rem]">
                "{MEMORIES[currentPhoto].caption}"
              </p>

              <div className="flex justify-between gap-4">
                <button onClick={prevPhoto} className="flex-1 py-2 bg-pink-100 hover:bg-pink-200 text-pink-600 rounded-xl transition-colors font-medium">
                  ก่อนหน้า
                </button>
                <button 
                  onClick={() => {
                    if (currentPhoto === MEMORIES.length - 1) setStage(2);
                    else nextPhoto();
                  }} 
                  className="flex-1 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-xl shadow-lg transition-colors font-medium"
                >
                  {currentPhoto === MEMORIES.length - 1 ? 'ไปต่อ ❤️' : 'รูปถัดไป'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 2: Letter */}
        {stage === 2 && (
          <div className="w-full max-w-md fade-in h-[60vh] flex items-center justify-center">
            <div className="bg-white/80 p-8 rounded-2xl shadow-xl w-full relative overflow-hidden border border-pink-100">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-300 via-red-300 to-pink-300"></div>
               <div className="whitespace-pre-wrap font-medium text-lg text-gray-700 leading-relaxed min-h-[200px]">
                 {typedText}
                 <span className="animate-pulse text-pink-500">|</span>
               </div>
               <div className="mt-4 text-right text-xs text-gray-400">
                 Reading...
               </div>
            </div>
          </div>
        )}

        {/* STAGE 3: The Question */}
        {stage === 3 && (
          <div className="text-center fade-in w-full max-w-sm">
            <div className="bg-white/90 p-8 rounded-[2rem] shadow-2xl border-4 border-pink-300 relative overflow-hidden">
               {/* Decorative background blobs */}
               <div className="absolute -top-10 -right-10 w-32 h-32 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
               <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>

               <h2 className="text-2xl font-bold text-gray-800 mb-8 relative z-10">
                 วาเลนไทน์นี้...<br/>
                 <span className="text-4xl text-pink-600 block mt-2">รักเราไหม? 🥺</span>
               </h2>

               <div className="flex flex-col gap-4 relative z-10 h-32 justify-center">
                 <button 
                   onClick={() => setStage(4)}
                   className="bg-green-500 hover:bg-green-600 text-white text-xl py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all font-bold flex justify-center items-center gap-2"
                 >
                   <Heart fill="white" size={24} className="animate-pulse"/> รัก☺️
                 </button>
                 
                 <button 
                   onMouseEnter={moveNoButton}
                   onClick={moveNoButton} // For mobile touch
                   style={{
                     transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                     transition: 'all 0.2s ease'
                   }}
                   className="bg-gray-300 text-gray-500 py-2 rounded-xl text-sm font-medium hover:bg-gray-400 cursor-not-allowed"
                 >
                   {runAwayCount > 0 ? (runAwayCount > 5 ? 'อย่าพยายามเลย 😂' : 'ไม่รักหรอก') : 'ขอคิดดูก่อน'}
                 </button>
               </div>
            </div>
          </div>
        )}

        {/* STAGE 4: Success */}
        {stage === 4 && (
          <div className="text-center fade-in relative">
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <div className="w-full h-full absolute animate-ping bg-pink-400 opacity-20 rounded-full scale-150"></div>
            </div>
            
            <div className="bg-white/90 backdrop-blur-xl p-10 rounded-full shadow-2xl border-8 border-pink-200 animate-[popIn_0.5s_ease-out]">
              <Heart size={120} className="text-red-500 mx-auto animate-bounce drop-shadow-lg" fill="#ef4444" />
            </div>
            
            <h1 className="text-5xl font-black text-white mt-8 drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)] animate-pulse">
              เย้!! ❤️ รักนะค้าบ
            </h1>
            <p className="text-white mt-4 text-xl drop-shadow-md">ขอบคุณที่เป็นความสดใสให้กันนะ</p>

            {/* Particles Effect (Simple CSS Implementation) */}
            {[...Array(20)].map((_, i) => (
              <div 
                key={i}
                className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full"
                style={{
                  backgroundColor: ['#ff0000', '#ff69b4', '#ffff00', '#00ff00', '#00ffff'][i % 5],
                  animation: `explode 1s ease-out forwards ${Math.random() * 0.5}s`,
                  transform: `rotate(${i * 18}deg) translate(0, 0)`
                }}
              ></div>
            ))}
            <style jsx>{`
              @keyframes explode {
                0% { transform: rotate(var(--r)) translate(0, 0); opacity: 1; }
                100% { transform: rotate(var(--r)) translate(150px, 150px); opacity: 0; }
              }
            `}</style>
          </div>
        )}

      </div>
    </div>
  );
}
