import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  Gift, 
  Music, 
  VolumeX, 
  Volume2, 
  Image as ImageIcon, 
  Mail, 
  MessageSquare, 
  Sparkles, 
  Plus, 
  X, 
  Send,
  Calendar,
  Clock,
  ChevronRight,
  Smile,
  Award,
  BookOpen,
  MapPin,
  Flame,
  CheckCircle,
  RefreshCw,
  Home,
  Delete,
  Play,
  Pause,
  MoveHorizontal
} from 'lucide-react';

// Komponen Khusus Kupon Gosok (Scratch Card)
const ScratchCard = ({ coupon, isSelected, onSelect }) => {
  const canvasRef = useRef(null);
  const [isScratched, setIsScratched] = useState(false);

  useEffect(() => {
    if (isSelected && !isScratched && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      // Isi kanvas dengan warna pelapis abu-abu estetik
      ctx.fillStyle = '#D1D5DB'; 
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Tambahkan pola lucu
      ctx.fillStyle = '#9CA3AF';
      ctx.font = 'bold 16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('GOSOK DI SINI! ✨', canvas.width / 2, canvas.height / 2);
    }
  }, [isSelected, isScratched]);

  const handleScratch = (e) => {
    if (!isSelected || isScratched || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    
    // Dapatkan posisi kursor/jari
    let x, y;
    if (e.touches && e.touches.length > 0) {
      x = e.touches[0].clientX - rect.left;
      y = e.touches[0].clientY - rect.top;
    } else {
      x = e.clientX - rect.left;
      y = e.clientY - rect.top;
    }

    // Menghapus lapisan kanvas
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();

    // Hitung persentase terhapus
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparentPixels = 0;
    for (let i = 3; i < imageData.data.length; i += 4) {
      if (imageData.data[i] === 0) transparentPixels++;
    }
    const clearPercentage = (transparentPixels / (canvas.width * canvas.height)) * 100;
    
    // Jika 40% sudah digosok, buka semuanya otomatis
    if (clearPercentage > 40) {
      setIsScratched(true);
    }
  };

  return (
    <div 
      className={`relative w-full h-[220px] rounded-3xl overflow-hidden transition-all duration-300 ${!isSelected ? 'bg-white border-2 border-purple-100 hover:border-pink-200 cursor-pointer shadow-md' : 'bg-[#FFF0F5] border-2 border-pink-300 shadow-xl scale-105'}`}
      onClick={() => !isSelected && onSelect(coupon.id)}
    >
      {!isSelected ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
          <Gift className="h-12 w-12 text-purple-300 mb-2" />
          <p className="text-sm font-bold text-purple-600">Pilih Kado Ini 🎁</p>
        </div>
      ) : (
        <>
          {/* Isi Hadiah Asli */}
          <div className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center space-y-3">
            <span className="text-5xl">{coupon.icon}</span>
            <h4 className="font-extrabold text-purple-950 text-lg">{coupon.title}</h4>
            <p className="text-xs text-purple-800 leading-relaxed font-medium">{coupon.desc}</p>
            {isScratched && (
              <span className="text-[10px] text-pink-600 font-extrabold uppercase mt-2 block animate-fade-in">
                Screenshot & Kirim ke aku ya! 🎟️
              </span>
            )}
          </div>
          
          {/* Kanvas Pelapis Gosok */}
          {!isScratched && (
            <canvas
              ref={canvasRef}
              width={300}
              height={220}
              className="absolute inset-0 w-full h-full cursor-pointer touch-none"
              onMouseMove={handleScratch}
              onTouchMove={handleScratch}
              onMouseDown={handleScratch}
              onTouchStart={handleScratch}
            />
          )}
        </>
      )}
    </div>
  );
};

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [confetti, setConfetti] = useState([]);
  
  const [candlesLit, setCandlesLit] = useState(true);
  const [cakeMessage, setCakeMessage] = useState("Make a wish dulu ya sayaang, baru ketuk lilinnya! 🎂✨");

  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const coupons = [
    { id: 1, title: "🧣 Pashmina Cantik", desc: "Pashmina super lembut pilihan aku khusus buat kamu. Biar kamu makin kelihatan anggun, hangat, dan cantik setiap hari! 💕", icon: "🧣" },
    { id: 2, title: "🌷 Bunga Anti Layu", desc: "Bunga cantik yang ga akan pernah layu sedikit pun, persis seperti rasa sayang aku ke kamu yang bakal terus tumbuh selamanya!", icon: "🌹" },
    { id: 3, title: "🍰 Kue Nyamm Enak", desc: "Kue manis super nyamm kesukaan kamu buat nemenin hari bahagia ini. Pokoknya siap-siap kenyang dan happy ya, sayaang!", icon: "🍰" }
  ];

  const [sliderPos, setSliderPos] = useState(50);

  const loveReasons = [
    "Senyum kamu selalu bisa bikin capek aku hilang seketika.",
    "Kamu pendengar yang paling baik di dunia.",
    "Aku suka cara kamu ketawa lepas pas dengar candaanku.",
    "Mata kamu selalu berbinar-binar kalau lagi cerita hal seru.",
    "Kamu selalu wangi dan bikin aku pengen peluk terus.",
    "Sifat sabar kamu ngadepin aku yang kadang ngeselin.",
    "Kamu itu rumah paling nyaman buat aku pulang.",
    "Cara kamu memandang hal-hal kecil bikin aku belajar bersyukur.",
    "Kepedulian kamu ke orang sekitar luar biasa tulus.",
    "Kamu selalu mendukung mimpiku bagaimanapun mustahilnya.",
    "Tingkah konyolmu kadang tiba-tiba muncul dan bikin gemas.",
    "Aku bisa jadi diriku sendiri 100% saat bareng kamu.",
    "Kamu punya cara unik buat bikin hati aku selalu meleleh.",
    "Rasa nyaman saat kamu nyender di pundakku.",
    "Ketegaran kamu saat ngehadapin masalah bikin aku kagum.",
    "Kamu selalu inget hal-hal kecil yang aku ceritain.",
    "Suaramu selalu jadi hal yang paling aku cari tiap hari.",
    "Perhatian kecilmu bikin aku merasa sangat berharga.",
    "Kamu gak pernah menyerah buat bantu aku jadi orang yang lebih baik.",
    "Aku sayang kamu karena kamu adalah kamu. Sederhana tapi segalanya."
  ];
  const [currentReason, setCurrentReason] = useState("Ketuk toplesnya buat lihat alasannya!");
  const [isJarShaking, setIsJarShaking] = useState(false);

  const [vnPlaying, setVnPlaying] = useState(false);
  const vnAudioRef = useRef(null);

  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizFeedback, setQuizFeedback] = useState("");
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const quizQuestions = [
    {
      q: "Di mana first date kitaa?",
      options: ["A. Nonton bioskop di Kebumenn kala itu", "B. Ke Tsuzuu AHAHWHAAHA", "C. Di ruang meeting :p"],
      correct: 0,
      loveNote: "Bener banget! Nonton bioskop di Kebumenn waktu itu adalah momen indah yang selalu bikin aku senyum-senyum sendiri kalau inget. 💕"
    },
    {
      q: "Apa hal kecil yang paling bikin aku gemes dan makin sayang sama Keisha?",
      options: ["A. Pas kamu lagi cemberut nungguin makanan", "B. Cara kamu ketawa lepas denger becandaan aku yang garing", "C. Semuanya tanpa kecuali, kamu selalu bikin aku gemes!"],
      correct: 2,
      loveNote: "Hehe 100% tepat! Nggak ada jawaban salah di sini, karena setiap detail kecil dari kamu selalu sukses bikin hati aku meleleh. 🥰"
    },
    {
      q: "Berapa besar rasa sayang aku ke Keisha hari ini?",
      options: ["A. Setinggi langit ke-7", "B. Sebanyak warna indah di alam semesta", "C. Tak terhingga pangkat tak terhingga!"],
      correct: 2,
      loveNote: "Sangat benar! Angka pun nggak bisa ngitung seberapa berartinya kamu di hidup aku sekarang dan seterusnya. 💕✨"
    }
  ];

  const [photos, setPhotos] = useState([
    { id: 1, url: "https://i.ibb.co.com/qF4qT5jJ/IMG-20260418-130943.jpg", caption: "Senyum yang selalu bikin hari-hari terasa lebih mudah.", likes: 18 },
    { id: 2, url: "https://i.ibb.co.com/pBcBYp54/IMG-20260503-142918.jpg", caption: "Banyak cerita seru yang udah kita lewatin bareng.", likes: 25 },
    { id: 3, url: "https://i.ibb.co.com/4wHgVxVR/IMG-20260407-WA0002.jpg", caption: "Menikmati waktu santai dan ketawa bareng kamu.", likes: 35 },
    { id: 4, url: "https://i.ibb.co.com/p6nwJ0RF/IMG-20260217-135826.jpg", caption: "Salah satu momen terbaik dari sekian banyak hari yang kita habiskan.", likes: 42 }
  ]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const milestones = [
    { date: "Pertama Sadar", title: "Buku Geo & Perasaanku", desc: "Jujur setelah beberapa hari kita bekerja sama membikin buku geo itu, aku sadar aku sudah jatuh cinta sama kamu. Eh lama kelamaan kamu bikin aku makin sayang sama kamu dan pengen milikin kamu even I know what's the reality, kamu lagi suka sama seseorang.", icon: "✨" },
    { date: "Momen Spesial", title: "Notifikasi Paling Bikin Happy", desc: "Setelah perjalanan yang suda kamu lalui kala itu, kamu mulai chat aku lagi. AHWAHAHW I'M VERY VERY HAPPY AT THAT TIME! Bahkan setelah aku tau cerita kamu itu, gada sedikitpun di benakku buat benci kamu, malah aku makin pengen bikin kamu bisa bahagia sama aku.", icon: "🥰" },
    { date: "Perjalanan Kita", title: "Melewati Banyak Hal", desc: "Akhirnya kita makin sering jalan bareng, main bareng, pulang bareng, semuanyaa bareng, karena aku mau samaa kamuu teruss. Also we have amazing days, we have days where we don't understand each other, we have days where we need to apologize, we have really sweet days, but in the end of the day it's me and you forever against the world.", icon: "💕" },
    { date: "Hari Ini", title: "Ulang Tahun Ke-18! 🎉", desc: "Momen paling berharga untuk bersyukur karena kamu telah hadir menghiasi hidup aku.", icon: "👑" }
  ];

  const loveLetterParagraphs = [
    "Hawoo sayaang,",
    "happy 18th birthday yaaa, finally legal juga sekarang. jujur ya, waktu tuh kerasa cepet banget. kayak baru kemarin kita duduk bareng ngerjain buku geo kala itu, awkward awkward dikit, belum deket kayak sekarang, terus tiba tiba sekarang udah sampai di titik ini, ngerayain hari spesial kamu bareng semua cerita yang pernah kita lewatin.",
    "hari ini bukan cuma soal kamu nambah umur, but it’s about everything you’ve been through sejauh ini. semua cerita, semua momen, semua hal yang ngebentuk kamu jadi kamu yang sekarang.",
    "semoga di umur kamu yang sekarang, kamu selalu dikelilingi hal hal baik, orang orang yang tulus, dan kebahagiaan yang ga ada habisnya.",
    "dengan semua yang udah kamu lewatin, semua tawa, semua hal yang mungkin ga semua orang tau, i just want you to remember this. you are strong, you are worthy, and you deserve all the happiness in the world.",
    "dan apapun langkah yang kamu ambil ke depan, percaya deh, selalu ada sesuatu yang baik yang nunggu kamu di sana.",
    "aku kadang suka mikir, lucu juga ya awalnya. dari hal sesimple tugas, ngobrol seadanya, terus pelan pelan berubah jadi sesuatu yang jauh lebih berarti buat aku. dan kalau aku jujur, di masa masa itu, di tengah sibuknya kita ngerjain itu semua, ada satu hal yang berubah di aku. aku mulai ngerasa sesuatu ke kamu. awalnya aku juga ga terlalu ngerti itu apa, cuma lama lama makin kerasa jelas.",
    "padahal waktu itu aku tau kondisi kamu kayak gimana. aku tau hati kamu lagi ada di tempat lain, dan secara logika harusnya itu cukup buat bikin aku mundur. tapi anehnya, engga. perasaan itu tetep ada, bahkan makin kuat. bukan karena aku maksa, tapi karena aku beneran cuma pengen kamu bahagia. sesimpel itu.",
    "terus waktu kamu mulai ngechat aku lagi, jujur aku masih inget banget rasanya. deg degannya tuh bukan yang biasa. kayak campur antara seneng, kaget, sama ga nyangka. hal kecil kayak chat dari kamu aja bisa bikin mood aku berubah seharian. dan tiap kamu cerita, entah itu hal random atau hal yang berat, aku ga pernah ngerasa capek dengerin. malah sebaliknya, aku ngerasa pengen ada buat kamu, pengen jadi tempat yang aman buat kamu balik.",
    "dari situ kita makin deket. ga kerasa, pelan pelan semuanya jadi lebih intens, lebih sering bareng, lebih banyak cerita. sampai akhirnya kamu ngajak aku nonton the conjuring di kebumen. jujur ya, itu salah satu momen yang bakal selalu aku inget. walaupun sempet ada sedikit drama di awal, tapi justru itu yang bikin hari itu makin berkesan.",
    "sejak saat itu, semua hal yang aku lakuin bareng kamu jadi sesuatu yang aku tunggu tunggu. pulang bareng, nongkrong, ngobrol ga jelas, ketawa sampe perut sakit, hal hal kecil yang mungkin keliatannya biasa aja, tapi buat aku itu berarti banget.",
    "tapi ya, ga semua selalu mulus. kita pernah berantem, pernah salah paham, pernah sama sama egois, pernah capek juga. ada hari dimana harus nurunin ego, belajar minta maaf, belajar ngertiin satu sama lain lagi. ada juga hari hari berat yang bikin mikir ulang banyak hal. tapi justru dari situ aku belajar, kalau semua itu bagian dari proses buat jadi lebih baik.",
    "dan jujur, aku bersyukur banget kamu masih ada sampai sekarang, dengan semua hal yang udah dilewatin.",
    "aku juga mau bilang sesuatu yang mungkin jarang aku ungkapin dengan jelas. aku tau aku belum jadi yang terbaik. aku tau kadang aku masih bikin kamu kesel, bikin kamu kecewa, atau bahkan nyakitin kamu tanpa aku sadar.",
    "dan untuk itu, aku minta maaf ya. beneran maaf. bukan sekadar kata kata doang, tapi aku sadar itu hal yang harus aku perbaiki. aku lagi belajar, pelan pelan, buat jadi versi diri aku yang lebih baik. mungkin aku belum sempurna sekarang, tapi aku ga akan berhenti berusaha.",
    "aku juga mau kamu tau, aku selalu dukung kamu. apapun yang kamu lakuin, selama itu baik buat kamu, aku bakal ada buat support kamu. bahkan di saat kamu lagi ragu sama diri kamu sendiri, aku tetap percaya sama kamu.",
    "di umur kamu yang sekarang, pasti bakal banyak hal baru yang kamu hadapin. mungkin bakal ada tekanan, pilihan, atau hal hal yang bikin kamu bingung. tapi aku harap kamu tetep jadi diri kamu sendiri. kamu yang aku kenal, yang kuat, yang tulus, dan punya hati yang hangat banget.",
    "dan kalau suatu hari kamu ngerasa cape, ngerasa ga cukup, atau ngerasa dunia lagi ga berpihak ke kamu, inget aja kamu ga sendirian. aku disini. mungkin aku ga selalu punya solusi, tapi aku bakal selalu ada buat dengerin kamu.",
    "at the end of the day, dari semua hal yang udah kita lewatin, aku cuma pengen bilang satu hal yang sederhana. aku bersyukur banget bisa kenal kamu.",
    "terima kasih udah stay, udah sabar, dan udah jadi bagian dari banyak cerita yang berarti buat aku.",
    "once again, happy birthday ya sayaang. semoga semua hal baik dateng ke kamu, satu satu, tanpa harus kamu kejar terlalu keras. kamu pantas dapetin itu.",
    "dan maaf ya, kalau aku masih belum jadi yang terbaik sampai sekarang. tapi aku janji, aku ga akan berhenti berusaha buat jadi lebih baik."
  ];

  const FLOWER_DATA = {
    'Q': { type: 'wildflower', color: '#FFFFFF', stem: '#4ADE80' }, 
    'W': { type: 'tulip', color: '#FDBA74', stem: '#34D399' },    
    'E': { type: 'daisy', color: '#FCD34D', center: '#854D0E', stem: '#4ADE80' },     
    'R': { type: 'tulip', color: '#60A5FA', stem: '#10B981' }, 
    'T': { type: 'fluffy', color: '#C084FC', stem: '#34D399' }, 
    'Y': { type: 'daisy', color: '#F9A8D4', center: '#BE185D', stem: '#4ADE80' },    
    'U': { type: 'fluffy', color: '#F472B6', stem: '#10B981' }, 
    'I': { type: 'wildflower', color: '#A78BFA', stem: '#4ADE80' },     
    'O': { type: 'tulip', color: '#FDE047', stem: '#34D399' }, 
    'P': { type: 'fluffy', color: '#FCA5A5', stem: '#10B981' },    
    'A': { type: 'wildflower', color: '#FBCFE8', stem: '#4ADE80' }, 
    'S': { type: 'tulip', color: '#F87171', stem: '#34D399' },     
    'D': { type: 'tulip', color: '#F9A8D4', stem: '#10B981' }, 
    'F': { type: 'wildflower', color: '#93C5FD', stem: '#4ADE80' },    
    'G': { type: 'fluffy', color: '#D8B4F8', stem: '#34D399' }, 
    'H': { type: 'daisy', color: '#FCA5A5', center: '#991B1B', stem: '#4ADE80' },     
    'J': { type: 'wildflower', color: '#60A5FA', stem: '#10B981' }, 
    'K': { type: 'tulip', color: '#6EE7B7', stem: '#34D399' },    
    'L': { type: 'daisy', color: '#FDE047', center: '#854D0E', stem: '#4ADE80' }, 
    'Z': { type: 'fluffy', color: '#FEF08A', stem: '#10B981' }, 
    'X': { type: 'tulip', color: '#C084FC', stem: '#34D399' },     
    'C': { type: 'wildflower', color: '#D8B4F8', stem: '#4ADE80' },    
    'V': { type: 'daisy', color: '#FBCFE8', center: '#BE185D', stem: '#10B981' }, 
    'B': { type: 'tulip', color: '#60A5FA', stem: '#34D399' }, 
    'N': { type: 'daisy', color: '#FDE047', center: '#854D0E', stem: '#4ADE80' },    
    'M': { type: 'wildflower', color: '#93C5FD', stem: '#10B981' }  
  };

  const FlowerSVG = ({ char, className = "w-full h-full", style={} }) => {
    const data = FLOWER_DATA[char.toUpperCase()] || FLOWER_DATA['A'];
    return (
      <svg viewBox="0 0 100 200" className={className} style={style} overflow="visible">
        <g transform="translate(0, 10)">
          {data.type === 'tulip' && (
            <>
              <path d="M50,180 Q55,120 50,60" stroke={data.stem} strokeWidth="4.5" fill="none" strokeLinecap="round" />
              <path d="M52,140 Q75,110 70,85 Q60,110 51,125" fill={data.stem} />
              <path d="M35,60 C35,85 65,85 65,60 C65,40 55,45 50,65 C45,45 35,40 35,60 Z" fill={data.color} />
            </>
          )}
          {data.type === 'fluffy' && (
            <>
              <path d="M50,180 Q45,110 50,60" stroke={data.stem} strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M48,120 Q30,105 35,80 Q45,100 49,110" fill={data.stem} />
              <circle cx="45" cy="55" r="14" fill={data.color} opacity="0.9"/>
              <circle cx="55" cy="55" r="14" fill={data.color} opacity="0.8"/>
              <circle cx="50" cy="45" r="14" fill={data.color} opacity="0.95"/>
              <circle cx="50" cy="65" r="14" fill={data.color} opacity="0.85"/>
            </>
          )}
          {data.type === 'daisy' && (
            <>
              <path d="M50,180 Q50,130 50,55" stroke={data.stem} strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M50,130 Q70,120 65,100 Q55,115 50,120" fill={data.stem} />
              {[...Array(10)].map((_, i) => (
                <ellipse key={i} cx="50" cy="55" rx="7" ry="22" fill={data.color} transform={`rotate(${i * 36}, 50, 55)`} />
              ))}
              <circle cx="50" cy="55" r="10" fill={data.center} />
            </>
          )}
          {data.type === 'wildflower' && (
            <>
              <path d="M50,180 Q50,130 50,80" stroke={data.stem} strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M50,150 Q30,110 35,75" stroke={data.stem} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M50,160 Q75,120 65,85" stroke={data.stem} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <circle cx="50" cy="78" r="6" fill={data.color} />
              <circle cx="35" cy="73" r="5" fill={data.color} />
              <circle cx="65" cy="83" r="5" fill={data.color} />
            </>
          )}
        </g>
      </svg>
    );
  };

  const [typedName, setTypedName] = useState("");
  const [showBouquetModal, setShowBouquetModal] = useState(false);
  const keyboardRows = [
    ['Q','W','E','R','T','Y','U','I','O','P'],
    ['A','S','D','F','G','H','J','K','L'],
    ['Z','X','C','V','B','N','M']
  ];

  const [togetherTime, setTogetherTime] = useState({ days: 370, hours: 8, minutes: 20, seconds: 45 });
  const audioRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setTogetherTime(prev => {
        let nextSec = prev.seconds + 1;
        let nextMin = prev.minutes;
        let nextHour = prev.hours;
        let nextDay = prev.days;

        if (nextSec >= 60) { nextSec = 0; nextMin += 1; }
        if (nextMin >= 60) { nextMin = 0; nextHour += 1; }
        if (nextHour >= 24) { nextHour = 0; nextDay += 1; }
        return { days: nextDay, hours: nextHour, minutes: nextMin, seconds: nextSec };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log(e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const triggerConfetti = () => {
    const colors = ['#EAE2F8', '#F3E8FF', '#FAE8FF', '#FCE7F3', '#FFF0F5', '#FFF'];
    const newConfetti = Array.from({ length: 80 }).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100, y: -15 - (Math.random() * 15),
      size: Math.random() * 14 + 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 1.5, duration: Math.random() * 2.5 + 2,
      rotation: Math.random() * 360, shape: Math.random() > 0.45 ? 'heart' : 'circle'
    }));
    setConfetti(prev => [...prev, ...newConfetti]);
    setTimeout(() => setConfetti([]), 5000);
  };

  const handleOpenWebsite = () => {
    setIsOpened(true);
    triggerConfetti();
    setTimeout(() => setIsPlaying(true), 600);
  };

  const handleBlowCandle = () => {
    if (candlesLit) {
      setCandlesLit(false);
      setCakeMessage("Yeyyy! Lilinnya mati! Semoga semua harapan kamu terkabul ya sayaang! 🥰🎈✨");
      triggerConfetti();
      if (!isPlaying) setIsPlaying(true);
    } else {
      setCandlesLit(true);
      setCakeMessage("Make a wish dulu ya sayaang, baru ketuk lilinnya! 🎂✨");
    }
  };

  const handleJarShake = () => {
    if(isJarShaking) return;
    setIsJarShaking(true);
    setTimeout(() => {
      setCurrentReason(loveReasons[Math.floor(Math.random() * loveReasons.length)]);
      setIsJarShaking(false);
      triggerConfetti();
    }, 600);
  };

  const toggleVN = () => {
    if(vnPlaying) {
      vnAudioRef.current.pause();
      setVnPlaying(false);
    } else {
      vnAudioRef.current.play();
      setVnPlaying(true);
      triggerConfetti();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#FDF9FF] via-[#F3E8FF] to-[#FFF0F5] font-sans text-purple-950 pb-16 relative overflow-x-hidden selection:bg-purple-200 selection:text-purple-900">
      
      {/* Background Audio (Christina Perri) */}
      <audio ref={audioRef} src="https://archive.org/download/AThousandYears_201902/A%20Thousand%20Years.mp3" loop />
      {/* Voice Note Audio Placeholder */}
      <audio ref={vnAudioRef} src="https://actions.google.com/sounds/v1/water/waves_crashing_on_rock_beach.ogg" onEnded={() => setVnPlaying(false)} />

      {/* Ornamen Latar */}
      <div className="fixed top-10 left-10 w-48 h-48 bg-purple-200/30 rounded-full filter blur-3xl pointer-events-none z-0"></div>
      <div className="fixed top-1/3 right-10 w-72 h-72 bg-pink-100/20 rounded-full filter blur-3xl pointer-events-none z-0"></div>
      
      {/* Confetti Renderer */}
      {confetti.map(c => (
        <div key={c.id} className="absolute pointer-events-none animate-fall z-50 text-2xl"
          style={{ left: `${c.x}%`, top: `${c.y}%`, color: c.color, fontSize: `${c.size}px`, animationDelay: `${c.delay}s`, animationDuration: `${c.duration}s`, transform: `rotate(${c.rotation}deg)`}}>
          {c.shape === 'heart' ? '🌸' : '✨'}
        </div>
      ))}

      {/* 1. LAYAR PEMBUKA */}
      {!isOpened ? (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 relative z-10">
          <div className="max-w-md w-full bg-white/80 backdrop-blur-xl border border-purple-100 p-8 rounded-[2rem] shadow-2xl text-center space-y-8 animate-fade-in">
            <div className="space-y-3">
              <span className="px-4 py-2 bg-pink-50 text-pink-600 text-sm font-bold uppercase rounded-full border border-pink-100 shadow-sm">
                Sweet 18th Celebration ✨
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold text-purple-950 font-serif leading-tight">
                Hai, Sayaang! 💕
              </h1>
              <p className="text-purple-800 text-sm md:text-base px-2">
                Aku udah buatin satu tempat khusus yang manis untuk merayakan hari kelahiranmu. Ketuk kado di bawah ya!
              </p>
            </div>
            <div className="flex justify-center py-4">
              <button onClick={handleOpenWebsite} className="relative group focus:outline-none">
                <div className="absolute -inset-2 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full blur opacity-75 group-hover:opacity-100 transition animate-pulse"></div>
                <div className="relative bg-white p-6 rounded-full shadow-lg transform group-hover:scale-110 active:scale-95 transition-all">
                  <Gift className="h-20 w-20 text-pink-400 animate-bounce" />
                </div>
              </button>
            </div>
            <button onClick={handleOpenWebsite} className="w-full bg-[#D8B4F8] hover:bg-[#C084FC] text-purple-950 py-4 px-6 rounded-2xl text-base font-extrabold shadow-md transition-all flex items-center justify-center gap-2">
              Buka Kejutan 🌸 <Heart className="h-5 w-5 fill-current animate-pulse text-pink-400" />
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-4xl mx-auto px-4 pt-6 pb-20 relative z-10 animate-fade-in-up space-y-24 text-base md:text-lg">
          
          {/* Header Bar */}
          <div className="flex justify-between items-center bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-purple-100 shadow-sm sticky top-4 z-40">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1.5 bg-pink-50 rounded-xl text-pink-500 font-bold text-sm">Keisha 🎀</span>
            </div>
            <button onClick={() => setIsPlaying(!isPlaying)} className="flex items-center gap-2 px-4 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 text-sm font-bold rounded-xl border border-purple-100 transition">
              {isPlaying ? <><Volume2 className="h-4 w-4 animate-bounce text-pink-500" /> <span>Matikan Musik 🎵</span></> : <><VolumeX className="h-4 w-4 text-purple-400" /> <span>Putar Musik 🎵</span></>}
            </button>
          </div>

          <div className="space-y-12 animate-fade-in pt-4">
            <div className="text-center space-y-5 max-w-2xl mx-auto">
              <div className="inline-block px-4 py-1.5 bg-pink-50 text-pink-600 rounded-full text-xs font-extrabold tracking-widest uppercase shadow-sm">
                  Selamat Bertambah Usia Ke-18
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold text-purple-950 font-serif leading-tight">
                Keisha Putrima Esi 🌸
              </h1>
              <p className="text-purple-800 leading-relaxed font-medium">
                "Satu tahun lagi kamu tumbuh menjadi wanita yang makin cantik, dewasa, dan menakjubkan. Terima kasih ya sudah mengizinkan aku menemani setiap langkah dan senyuman kamu, sayaang."
              </p>
            </div>

            {/* Kue Ulang Tahun */}
            <div className="bg-white/60 backdrop-blur-md border border-purple-100 p-8 md:p-10 rounded-[2.5rem] shadow-xl text-center max-w-xl mx-auto space-y-8">
              <h3 className="font-bold text-purple-900 font-serif text-lg md:text-xl">{cakeMessage}</h3>
              <div className="flex justify-center py-4">
                <button onClick={handleBlowCandle} className="focus:outline-none transition transform hover:scale-105 active:scale-95 cursor-pointer relative">
                  <svg className="w-72 h-72" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {candlesLit && (
                      <g className="animate-pulse">
                        <path d="M100 25 C97 15, 103 15, 100 25 Z" fill="#FBBF24" />
                        <path d="M100 21 C98 17, 102 17, 100 21 Z" fill="#F59E0B" />
                      </g>
                    )}
                    <rect x="98" y="25" width="4" height="25" rx="1" fill={candlesLit ? "#F472B6" : "#E5E7EB"} />
                    <rect x="50" y="50" width="100" height="40" rx="12" fill="#FCE7F3" />
                    <path d="M50 62 Q60 70 70 62 T90 62 T110 62 T130 62 T150 62 L150 50 L50 50 Z" fill="#FBCFE8" />
                    <rect x="40" y="85" width="120" height="55" rx="15" fill="#FFF0F5" />
                    <circle cx="65" cy="110" r="6" fill="#F472B6" />
                    <circle cx="100" cy="110" r="6" fill="#D8B4F8" />
                    <circle cx="135" cy="110" r="6" fill="#F472B6" />
                    <rect x="55" y="70" width="90" height="15" rx="6" fill="#FFF" stroke="#FBCFE8" />
                    <text x="100" y="81" fill="#DB2777" fontSize="8" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">KEISHA 18</text>
                    <ellipse cx="100" cy="142" rx="75" ry="10" fill="#F3E8FF" />
                  </svg>
                </button>
              </div>
              {!candlesLit && (
                <button onClick={() => setCandlesLit(true)} className="px-5 py-2.5 bg-pink-100 hover:bg-pink-200 text-pink-700 font-bold rounded-xl shadow-sm">
                  Nyalakan lilinnya lagi 🕯️
                </button>
              )}
            </div>

            {/* Waktu Kebersamaan */}
            <div className="bg-white/50 backdrop-blur-md border border-purple-100 p-8 rounded-[2rem] shadow-lg max-w-2xl mx-auto text-center space-y-6">
              <div className="flex justify-center items-center gap-2 text-purple-900 font-extrabold text-lg">
                <Clock className="h-6 w-6 text-pink-400" /> <span>Setiap Detik Bersamamu Berharga</span>
              </div>
              <div className="grid grid-cols-4 gap-4 max-w-lg mx-auto">
                {[{ label: "Hari", value: togetherTime.days }, { label: "Jam", value: togetherTime.hours }, { label: "Menit", value: togetherTime.minutes }, { label: "Detik", value: togetherTime.seconds }].map((t, i) => (
                  <div key={i} className="bg-white p-4 rounded-2xl border border-purple-50 flex flex-col items-center shadow-sm">
                    <span className="text-3xl md:text-5xl font-extrabold text-pink-600 tabular-nums">{String(t.value).padStart(2, '0')}</span>
                    <span className="text-xs md:text-sm text-purple-400 font-extrabold uppercase mt-2">{t.label}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm md:text-base text-purple-600 font-medium">Waktu akan terus berjalan, dan aku pengen terus bikin hari-hari kamu dipenuhi tawa ceria, sayaang. 💕</p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-16 opacity-80"><div className="h-40 w-1 bg-gradient-to-b from-purple-300 via-pink-200 to-transparent mb-5 rounded-full"></div><Heart className="h-8 w-8 text-pink-400 animate-bounce mb-4 fill-current" /><span className="text-sm font-bold tracking-widest uppercase text-purple-500 text-center">Pelan-pelan yaa scrollnya... 💕</span></div>

          <div className="space-y-16 animate-fade-in">
            {/* Kado Kupon Gosok */}
            <div className="space-y-8">
              <div className="text-center space-y-3">
                <span className="px-4 py-1.5 bg-pink-50 text-pink-600 font-extrabold rounded-full uppercase tracking-wider shadow-sm">🎟️ Kupon Gosok Cinta</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-purple-950 font-serif">Pilih & Gosok Kadomu!</h2>
                <p className="text-purple-700 max-w-xl mx-auto">Aku udah siapin hadiah imut khusus buat kamu. Pilih satu kartu di bawah, lalu **gosok layar HP-mu** pakai jari buat lihat hadiah aslinya!</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                {coupons.map((coupon) => (
                  <ScratchCard key={coupon.id} coupon={coupon} isSelected={selectedCoupon === coupon.id} onSelect={(id) => { setSelectedCoupon(id); triggerConfetti(); }} />
                ))}
              </div>
              {selectedCoupon && (
                <div className="text-center pt-4 animate-fade-in">
                  <span className="inline-flex items-center gap-2 font-bold text-pink-500 bg-pink-50 px-6 py-3 rounded-xl shadow-sm border border-pink-100">
                    <CheckCircle className="h-5 w-5" /> Hadiah sudah dipilih! 💕
                  </span>
                </div>
              )}
            </div>

            {/* Kuis Kicik */}
            <div className="bg-white/60 backdrop-blur-md border border-purple-100 p-8 md:p-10 rounded-[2.5rem] shadow-xl max-w-2xl mx-auto space-y-8">
              <div className="flex items-center gap-3 border-b-2 border-purple-100 pb-5">
                <Award className="h-8 w-8 text-pink-500 animate-bounce" />
                <h3 className="font-extrabold text-purple-950 text-2xl font-serif">Kuis Kicik 💕</h3>
              </div>
              <div className="space-y-6">
                <div className="space-y-3">
                  <span className="text-sm bg-pink-50 text-pink-600 font-extrabold px-3 py-1.5 rounded-full shadow-sm">Tebakan {quizIndex + 1} dari {quizQuestions.length}</span>
                  <h4 className="text-xl font-bold text-purple-950 leading-snug">{quizQuestions[quizIndex].q}</h4>
                </div>
                <div className="space-y-4">
                  {quizQuestions[quizIndex].options.map((opt, oIdx) => (
                    <button key={oIdx} disabled={quizAnswered || isQuizCompleted} onClick={() => { 
                        setQuizAnswered(true); 
                        if(oIdx === quizQuestions[quizIndex].correct) { 
                          setQuizFeedback(`Betul Banget! ✨\n${quizQuestions[quizIndex].loveNote}`); 
                          triggerConfetti(); 
                        } else { 
                          setQuizFeedback(`Hampir bener! Tapi tebakan terbaiknya:\n${quizQuestions[quizIndex].loveNote}`); 
                        } 
                      }} 
                      className={`w-full text-left p-5 text-base font-medium rounded-2xl border-2 transition duration-200 ${quizAnswered ? oIdx === quizQuestions[quizIndex].correct ? 'bg-green-50 border-green-300 text-green-900 font-bold shadow-md' : 'bg-gray-50 border-gray-100 text-gray-400' : 'bg-white border-purple-100 hover:border-pink-300 hover:bg-pink-50/20'}`}>
                      {opt}
                    </button>
                  ))}
                </div>
                {quizAnswered && (
                  <div className="bg-purple-50 p-6 rounded-2xl border-2 border-purple-200 text-purple-950 leading-relaxed space-y-5 animate-fade-in">
                    <p className="whitespace-pre-line font-semibold">{quizFeedback}</p>
                    <div className="flex justify-end">
                      {quizIndex < quizQuestions.length - 1 ? (
                        <button onClick={() => { setQuizAnswered(false); setQuizFeedback(""); setQuizIndex((prev) => prev + 1); }} className="px-6 py-3 bg-[#D8B4F8] hover:bg-[#C084FC] text-purple-950 font-extrabold rounded-xl shadow-md flex items-center gap-2 transition">
                          Tebakan Selanjutnya <ChevronRight className="h-5 w-5" />
                        </button>
                      ) : (
                        <span className="px-6 py-3 bg-pink-100 text-pink-700 font-extrabold rounded-xl shadow-md flex items-center gap-2 border border-pink-200">
                          <CheckCircle className="h-5 w-5" /> Kuis Selesai! 💕
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-16 opacity-80"><div className="h-40 w-1 bg-gradient-to-b from-pink-300 via-purple-200 to-transparent mb-5 rounded-full"></div><Sparkles className="h-8 w-8 text-[#C084FC] animate-pulse mb-4" /><span className="text-sm font-bold tracking-widest uppercase text-purple-500 text-center">Masih ada yang seru di bawah... ✨</span></div>

          <div className="space-y-16 animate-fade-in">
            
            {/* Mesin Waktu Kita */}
            <div className="bg-white/50 p-8 rounded-[2.5rem] shadow-xl space-y-6 text-center border border-purple-100 w-full max-w-sm mx-auto md:max-w-md">
              <h3 className="text-2xl font-extrabold text-purple-950 font-serif">Mesin Waktu Kita ⏳</h3>
              <p className="text-purple-700 text-sm">Geser garis tengah foto ini pakai jarimu!</p>
              
              <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden touch-none select-none border-4 border-white shadow-inner max-h-[600px]">
                {/* Gambar Dasar (After) - Kanan (Sekarang) */}
                <img src="https://i.ibb.co.com/SwbskQJw/IMG-20260507-WA0019.jpg" alt="Sekarang" className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none" />
                <div className="absolute bottom-4 right-4 bg-white/80 px-3 py-1 rounded-full text-[10px] font-bold text-pink-600 shadow-sm">KITA SEKARANG 💕</div>
                
                {/* Gambar Atas (Before) - Kiri (Foto Bareng Pertama) */}
                <div className="absolute inset-0 w-full h-full object-cover pointer-events-none border-r-4 border-[#C084FC]" style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}>
                  <img src="https://i.ibb.co.com/BVrdqgQv/IMG-20251006-WA0089.jpg" alt="Dulu" className="absolute inset-0 w-full h-full object-cover object-center" />
                  <div className="absolute top-4 left-4 bg-white/80 px-3 py-1 rounded-full text-[10px] font-bold text-purple-700 shadow-sm">FOTO BARENG PERTAMA ✨</div>
                </div>

                {/* Slider Input Transparent */}
                <input type="range" min="0" max="100" value={sliderPos} onChange={(e) => setSliderPos(e.target.value)} className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20" />
                
                {/* Visual Handle */}
                <div className="absolute top-1/2 -translate-y-1/2 w-8 h-8 bg-[#C084FC] text-white rounded-full flex items-center justify-center shadow-lg z-10 pointer-events-none transition-transform" style={{ left: `calc(${sliderPos}% - 16px)` }}>
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>
            </div>

            <div className="text-center space-y-3">
              <span className="px-4 py-1.5 bg-pink-50 text-pink-600 font-extrabold rounded-full uppercase tracking-wider">📸 Polaroid Memori</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-purple-950 font-serif">Kenangan Terindah Kita</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {photos.map(photo => (
                <div key={photo.id} onClick={() => setSelectedPhoto(photo)} className="bg-white p-6 pb-8 rounded-3xl shadow-lg border border-purple-100 flex flex-col justify-between hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer group">
                  <div className="overflow-hidden rounded-2xl bg-purple-50 aspect-square">
                    <img src={photo.url} alt={photo.caption} className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500"/>
                  </div>
                  <p className="mt-6 text-center font-serif text-lg font-semibold text-purple-800 italic px-2">"{photo.caption}"</p>
                </div>
              ))}
            </div>

            {/* Toples Cinta (Jar of Love) */}
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-8 md:p-12 rounded-[3rem] shadow-xl max-w-2xl mx-auto space-y-8 text-center border-2 border-pink-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-200 rounded-bl-full opacity-30"></div>
              <h3 className="text-3xl font-extrabold text-purple-950 font-serif">Toples Cinta Buat Keisha 🍬</h3>
              <p className="text-purple-700 font-medium">Di dalam toples ini ada 20 alasan umum kenapa aku sayang banget sama kamu. Ketuk toplesnya buat lihat alasannya!</p>
              
              <div className="flex flex-col items-center justify-center gap-6">
                <button onClick={handleJarShake} className={`relative focus:outline-none transition-transform ${isJarShaking ? 'animate-shake' : 'hover:scale-105 active:scale-95'}`}>
                  <svg width="120" height="150" viewBox="0 0 100 120" fill="none" className="drop-shadow-xl">
                    <path d="M30 10 H70 V20 H30 Z" fill="#D8B4F8" stroke="#C084FC" strokeWidth="3"/>
                    <path d="M25 20 Q10 40 15 110 Q50 120 85 110 Q90 40 75 20 Z" fill="#F3E8FF" fillOpacity="0.7" stroke="#E9D5FF" strokeWidth="3"/>
                    <text x="50" y="70" fontSize="30" textAnchor="middle" fill="#F472B6" opacity="0.8">💕</text>
                    <path d="M30 30 L70 30 M25 40 L75 40" stroke="#FFF" strokeWidth="2" opacity="0.5"/>
                  </svg>
                </button>
                
                <div className="w-full bg-white px-6 py-4 rounded-2xl border-2 border-pink-200 shadow-inner min-h-[80px] flex items-center justify-center">
                  <p className="text-pink-700 font-bold font-serif text-lg animate-fade-in">"{currentReason}"</p>
                </div>
              </div>
            </div>

            <div className="bg-white/50 backdrop-blur-md border border-purple-100 p-8 md:p-10 rounded-[2.5rem] shadow-xl max-w-2xl mx-auto space-y-8">
              <div className="text-center space-y-2">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-pink-50 text-pink-600 text-sm font-extrabold rounded-full shadow-sm"><BookOpen className="h-5 w-5" /> Jurnal Cinta Kita</span>
                <h3 className="font-extrabold text-purple-950 text-2xl font-serif">Cerita Perjalanan Kita</h3>
              </div>
              <div className="relative border-l-4 border-pink-200 ml-6 pl-8 space-y-10 py-4">
                {milestones.map((milestone, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-[52px] top-1 bg-white border-4 border-pink-300 w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-md">{milestone.icon}</span>
                    <div className="space-y-2">
                      <span className="text-xs font-extrabold text-pink-500 uppercase tracking-widest">{milestone.date}</span>
                      <h4 className="font-extrabold text-xl text-purple-950">{milestone.title}</h4>
                      <p className="text-base text-purple-800 leading-relaxed font-medium">{milestone.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-16 opacity-80"><div className="h-40 w-1 bg-gradient-to-b from-purple-300 via-pink-300 to-transparent mb-5 rounded-full"></div><Mail className="h-8 w-8 text-pink-500 animate-bounce mb-4" /><span className="text-sm font-bold tracking-widest uppercase text-purple-500 text-center">Spesial buat kamu... 💌</span></div>

          <div className="space-y-16 animate-fade-in">
            
            {/* Pesan Suara / Voice Note */}
            <div className="bg-[#18181B] p-8 rounded-[2.5rem] shadow-2xl max-w-xl mx-auto text-center border-4 border-[#27272A] relative overflow-hidden flex flex-col items-center">
              <div className="absolute top-4 left-4 flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                <span className="text-xs font-bold text-zinc-400">REC</span>
              </div>
              <h3 className="text-white text-xl font-bold font-serif mt-6 mb-2">Voice Note Rahasia 🎙️</h3>
              <p className="text-zinc-400 text-sm mb-6">Pencet tombol play untuk dengerin suara asliku ya!</p>
              
              <div className="w-full bg-[#27272A] rounded-2xl p-4 flex items-center gap-4">
                <button onClick={toggleVN} className="w-14 h-14 bg-[#D8B4F8] hover:bg-[#C084FC] rounded-full flex items-center justify-center shadow-lg transition active:scale-95">
                  {vnPlaying ? <Pause className="h-6 w-6 text-purple-950" /> : <Play className="h-6 w-6 text-purple-950 ml-1" />}
                </button>
                <div className="flex-1 h-10 flex items-center gap-1 overflow-hidden opacity-80">
                  {[...Array(20)].map((_, i) => (
                    <div key={i} className={`w-2 bg-[#C084FC] rounded-full transition-all duration-100 ${vnPlaying ? 'animate-pulse' : ''}`} style={{ height: `${Math.max(10, Math.random() * (vnPlaying ? 40 : 15))}px` }}></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Surat Istimewa (Inline Accordion) */}
            <div className="bg-white/60 backdrop-blur-md border border-purple-100 p-8 md:p-10 rounded-[3rem] shadow-2xl flex flex-col items-center text-center relative max-w-2xl mx-auto transition-all duration-700">
              <div className="w-16 h-16 bg-pink-50 text-pink-500 rounded-2xl flex items-center justify-center shadow-sm mb-4"><Mail className="h-8 w-8" /></div>
              <h3 className="text-3xl font-extrabold text-purple-900 font-serif mb-3">Surat Cinta dari Aku 💌</h3>
              <p className="text-purple-700 font-medium max-w-lg mb-8">Satu surat khusus yang panjang banget dan jujur dari dalam hati. Klik tombol ini buat baca ya sayaang.</p>
              
              {!isLetterOpen ? (
                <button onClick={() => { setIsLetterOpen(true); triggerConfetti(); }} className="relative cursor-pointer transition-transform hover:scale-105 active:scale-95">
                  <div className="w-56 h-36 bg-[#FCE7F3] border-2 border-pink-200 rounded-2xl shadow-lg relative flex items-center justify-center">
                    <div className="absolute top-0 left-0 w-0 h-0 border-l-[112px] border-l-transparent border-r-[112px] border-r-transparent border-t-[70px] border-t-pink-200/80 rounded-t-sm z-20"></div>
                    <div className="absolute bottom-0 left-0 w-full h-16 bg-pink-50/50 border-t-2 border-pink-100 rounded-b-2xl z-10"></div>
                    <span className="z-30 text-sm font-extrabold text-pink-700 bg-white px-5 py-2.5 rounded-full border border-pink-200 flex items-center gap-2 shadow-md">Buka Surat <Heart className="h-5 w-5 text-pink-400 fill-current animate-pulse" /></span>
                  </div>
                </button>
              ) : (
                <div className="w-full bg-[#FFF0F5] rounded-3xl p-6 md:p-8 border-2 border-pink-200 shadow-inner animate-fade-in text-justify mt-4">
                  <div className="flex justify-end mb-4">
                    <button onClick={() => setIsLetterOpen(false)} className="p-2 bg-pink-100 hover:bg-pink-200 rounded-full text-pink-700 shadow-sm transition"><X className="h-5 w-5" /></button>
                  </div>
                  <div className="space-y-4 text-purple-950 font-medium text-sm md:text-base leading-relaxed overflow-y-auto max-h-[60vh] pr-2 custom-scrollbar">
                    {loveLetterParagraphs.map((p, i) => <p key={i}>{p}</p>)}
                    <div className="pt-6 mt-4 border-t-2 border-pink-200/50 font-serif italic text-pink-700 text-right pr-2">
                      made with love,<br /><span className="font-extrabold text-xl mt-1 block">Harits 💕</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* FLOWER LANGUAGE KEYBOARD - DI DALAM KOTAK */}
            <div className="bg-[#0a0a0a] p-4 md:p-6 rounded-[2rem] shadow-2xl max-w-lg mx-auto border-4 border-zinc-800 relative overflow-hidden flex flex-col justify-end min-h-[500px] md:min-h-[550px]">
              
              {/* Pesan Instruksi Singkat di Pojok (Hilang jika sudah ngetik) */}
              {!showBouquetModal && typedName.length === 0 && (
                <div className="absolute top-6 left-0 right-0 text-center animate-pulse z-20">
                  <p className="text-zinc-500 font-bold tracking-widest text-sm">Ketik namamu di sini...</p>
                </div>
              )}

              {/* Teks Hasil Saat Selesai */}
              <div className={`absolute top-6 left-0 right-0 z-30 flex flex-col items-center transition-all duration-700 ${showBouquetModal ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-10 pointer-events-none'}`}>
                <h3 className="text-3xl md:text-4xl font-extrabold text-white font-serif tracking-widest uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">{typedName}</h3>
                <p className="text-xs text-zinc-400 mt-2 font-medium italic">Buket spesial untukmu 💕</p>
                <button onClick={() => { setShowBouquetModal(false); setTypedName(""); }} className="mt-4 px-5 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-full transition flex items-center gap-2 text-xs font-bold border border-white/30 shadow-lg">
                  <RefreshCw className="h-4 w-4" /> Bikin Baru
                </button>
              </div>

              {/* Bunga yang Tumbuh & Rangkaian Buket */}
              <div className={`absolute inset-0 flex items-end justify-center pointer-events-none transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${showBouquetModal ? 'pb-[80px] scale-[0.85]' : 'pb-[180px] scale-[0.6]'}`}>
                
                {typedName.split('').map((char, index) => {
                  const total = typedName.length;
                  // Rentangan buket agar memancar
                  const maxSpread = Math.min((total - 1) * 14, 110); 
                  let angle = total > 1 ? (index / (total - 1) - 0.5) * maxSpread : 0;
                  
                  // Efek natural & acak tanpa bikin error (menggunakan pseudo-random dari index)
                  const pseudoRandom1 = Math.sin(index + 1);
                  const pseudoRandom2 = Math.cos(index + 2);
                  
                  const randomAngle = angle + (pseudoRandom1 * 12);
                  const randomHeight = Math.abs(pseudoRandom2 * 70);
                  const scale = 1.3 - (Math.abs(angle) / 250); 
                  const zIndexValue = 10 + Math.floor(pseudoRandom1 * 5); // Acak depan/belakang

                  return (
                    <div key={index} className="absolute bottom-0 origin-bottom transition-all duration-700 ease-out"
                      style={{ 
                        transform: `rotate(${randomAngle}deg) scale(${scale}) translateY(-${randomHeight}px)`, 
                        width: '120px', 
                        height: '350px',
                        zIndex: zIndexValue
                      }}>
                      <div className={showBouquetModal ? "w-full h-full anim-sway" : "w-full h-full"} style={{ animationDelay: `${index * 0.1}s` }}>
                        <FlowerSVG char={char} />
                      </div>
                    </div>
                  );
                })}

                {/* Penutup Lilac (Wrapper) - Muncul saat OK */}
                <div className={`absolute bottom-[-10px] z-20 transition-all duration-1000 origin-bottom ${showBouquetModal ? 'opacity-100 scale-[1.35] translate-y-0' : 'opacity-0 scale-50 translate-y-10'}`}>
                  <svg viewBox="0 0 100 100" className="w-48 h-48 overflow-visible">
                    <path d="M25,30 L75,30 L60,95 Q50,105 40,95 Z" fill="#D8B4F8" stroke="#C084FC" strokeWidth="2" strokeLinejoin="round" />
                    <g transform="translate(0, 15)">
                      <path d="M15,30 Q35,15 50,35 Q65,15 85,30 Q70,55 50,35 Q30,55 15,30 Z" fill="#C084FC" />
                      <circle cx="50" cy="35" r="4" fill="#A855F7" />
                      <path d="M47,38 Q40,60 35,75 M53,38 Q60,60 65,75" stroke="#A855F7" strokeWidth="3" fill="none" strokeLinecap="round" />
                    </g>
                  </svg>
                </div>

                {/* Bintang-bintang Kecil (Sparkles) */}
                {showBouquetModal && [...Array(5)].map((_, i) => (
                  <Sparkles key={`sparkle-${i}`} className="absolute text-yellow-300 anim-sparkle z-40" 
                    style={{ 
                      animationDelay: `${(typedName.length * 0.1) + 0.5 + (Math.sin(i) * 1.5)}s`,
                      top: `${10 + Math.abs(Math.sin(i)) * 60}%`,
                      left: `${20 + Math.abs(Math.cos(i)) * 60}%`,
                      width: `${15 + Math.abs(Math.sin(i)) * 15}px`,
                      height: `${15 + Math.abs(Math.sin(i)) * 15}px`
                    }} 
                  />
                ))}
              </div>

              {/* TIKTOK STYLE KEYBOARD */}
              <div className={`w-full relative z-30 transition-all duration-700 ${showBouquetModal ? 'translate-y-[120%] opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'}`}>
                <div className="flex flex-col gap-1 w-full max-w-[500px] mx-auto select-none p-1.5 bg-[#18181A] rounded-xl border border-[#2A2A2A]">
                  {keyboardRows.map((row, rowIdx) => (
                    <div key={rowIdx} className="flex justify-center gap-1 w-full">
                      {rowIdx === 1 && <div className="w-[4%] md:w-[6%]"></div>}
                      {row.map(char => (
                        <button key={char} onClick={() => { if(typedName.length < 15) { setTypedName(prev => prev + char); } }} 
                          className="flex-1 aspect-[3/4] max-w-[42px] md:max-w-[50px] bg-[#2A2A2C] hover:bg-[#3A3A3E] rounded-md flex flex-col items-center justify-between py-1 transition-colors border-b-2 border-black active:border-b-0 active:translate-y-[2px] relative overflow-hidden group">
                          
                          {/* Gambar Bunga Mini di Tombol */}
                          <div className="absolute -bottom-1 w-full h-[120%] opacity-80 group-hover:opacity-100 transition-opacity flex justify-center pointer-events-none">
                             <FlowerSVG char={char} className="w-[85%] h-full" />
                          </div>
                          
                          {/* Huruf Keyboard */}
                          <span className="text-[10px] md:text-xs text-white/90 font-bold z-10 self-start ml-1.5 mt-0.5">{char}</span>
                        </button>
                      ))}
                      {rowIdx === 2 && (
                        <div className="flex flex-1 gap-1 min-w-[85px] md:min-w-[95px] ml-1">
                          <button onClick={() => setTypedName(prev => prev.slice(0, -1))} className="flex-1 bg-[#A0A0A0] hover:bg-[#B0B0B0] rounded-md flex items-center justify-center transition-colors border-b-2 border-[#707070] active:border-b-0 active:translate-y-[2px]">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="black" xmlns="http://www.w3.org/2000/svg">
                              <path d="M12 4L4 12L12 20V15H20V9H12V4Z" />
                            </svg>
                          </button>
                          <button onClick={() => { if(typedName.length > 0) { setShowBouquetModal(true); triggerConfetti(); } }} className="flex-[1.2] bg-[#A0A0A0] hover:bg-[#B0B0B0] rounded-md flex items-center justify-center font-extrabold text-black text-sm transition-colors border-b-2 border-[#707070] active:border-b-0 active:translate-y-[2px]">
                            OK
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* FOTO POLAROID MODAL (Klik Gambar Membesar di Tempat) */}
          {selectedPhoto && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in" onClick={() => setSelectedPhoto(null)}>
              <div className="bg-white max-w-sm w-full rounded-[2rem] p-4 shadow-2xl relative space-y-4 animate-scale-up" onClick={(e) => e.stopPropagation()}>
                <button onClick={() => setSelectedPhoto(null)} className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-black/80 text-white rounded-full transition z-10"><X className="h-5 w-5" /></button>
                <div className="rounded-xl overflow-hidden bg-purple-50 flex justify-center items-center">
                  <img src={selectedPhoto.url} alt="Gallery" className="w-full h-auto max-h-[70vh] object-contain mx-auto" />
                </div>
                <div className="text-center py-2"><p className="font-serif text-base font-bold text-purple-900 leading-relaxed">"{selectedPhoto.caption}"</p></div>
              </div>
            </div>
          )}

        </div>
      )}

      {/* Global CSS for Animations */}
      <style>{`
        .animate-shake { animation: shake 0.6s cubic-bezier(.36,.07,.19,.97) both; }
        @keyframes shake {
          10%, 90% { transform: translate3d(-2px, 0, 0) rotate(-5deg); }
          20%, 80% { transform: translate3d(4px, 0, 0) rotate(5deg); }
          30%, 50%, 70% { transform: translate3d(-6px, 0, 0) rotate(-5deg); }
          40%, 60% { transform: translate3d(6px, 0, 0) rotate(5deg); }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.8s ease-out forwards; }

        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }

        @keyframes scale-up {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-up { animation: scale-up 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }

        @keyframes fall {
          to { transform: translateY(100vh) rotate(720deg); }
        }
        .animate-fall { animation-name: fall; animation-timing-function: linear; animation-fill-mode: forwards; }

        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #F9A8D4; border-radius: 10px; }
        
        .anim-sway {
          animation: sway 4s ease-in-out infinite alternate;
          transform-origin: bottom center;
        }
        @keyframes sway {
          0% { transform: rotate(-3deg); }
          100% { transform: rotate(3deg); }
        }

        .anim-sparkle {
          animation: sparkle 2s infinite ease-in-out both;
        }
        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
}