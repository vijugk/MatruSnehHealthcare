import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Baby, 
  Utensils, 
  Bell, 
  AlertTriangle, 
  MessageSquare, 
  User, 
  Home,
  ChevronRight,
  Plus,
  Phone,
  Send,
  ArrowLeft,
  Settings,
  LogOut
} from 'lucide-react';

// --- Types ---
type Screen = 'splash' | 'onboarding' | 'login' | 'dashboard' | 'kick-counter' | 'nutrition' | 'emergency' | 'chat' | 'profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [isLogged, setIsLogged] = useState(false);

  // Simple Router Simulation
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('onboarding');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const navigate = (screen: Screen) => setCurrentScreen(screen);

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-slate-50 overflow-hidden shadow-2xl relative border-x border-slate-200">
      <AnimatePresence mode="wait">
        {currentScreen === 'splash' && <SplashScreen key="splash" />}
        {currentScreen === 'onboarding' && <OnboardingScreen key="onboarding" onNext={() => navigate('login')} />}
        {currentScreen === 'login' && <LoginScreen key="login" onLogin={() => { setIsLogged(true); navigate('dashboard'); }} />}
        {currentScreen === 'dashboard' && <DashboardScreen key="dashboard" navigate={navigate} />}
        {currentScreen === 'kick-counter' && <KickCounter key="kick" onBack={() => navigate('dashboard')} />}
        {currentScreen === 'nutrition' && <NutritionScreen key="nutrition" onBack={() => navigate('dashboard')} />}
        {currentScreen === 'emergency' && <EmergencyScreen key="emergency" onBack={() => navigate('dashboard')} />}
        {currentScreen === 'chat' && <ChatScreen key="chat" onBack={() => navigate('dashboard')} />}
        {currentScreen === 'profile' && <ProfileScreen key="profile" onBack={() => navigate('dashboard')} onLogout={() => { setIsLogged(false); navigate('login'); }} />}
      </AnimatePresence>

      {/* Bottom Nav (Only on Dashboard-related screens) */}
      {isLogged && ['dashboard', 'chat', 'profile'].includes(currentScreen) && (
        <nav className="h-16 bg-white border-t border-slate-200 flex items-center justify-around px-4">
          <button onClick={() => navigate('dashboard')} className={`flex flex-col items-center ${currentScreen === 'dashboard' ? 'text-purple-600' : 'text-slate-400'}`}>
            <Home size={24} />
            <span className="text-[10px] mt-1 text-center">Home</span>
          </button>
          <button onClick={() => navigate('chat')} className={`flex flex-col items-center ${currentScreen === 'chat' ? 'text-purple-600' : 'text-slate-400'}`}>
            <MessageSquare size={24} />
            <span className="text-[10px] mt-1 text-center">AI Chat</span>
          </button>
          <button onClick={() => navigate('profile')} className={`flex flex-col items-center ${currentScreen === 'profile' ? 'text-purple-600' : 'text-slate-400'}`}>
            <User size={24} />
            <span className="text-[10px] mt-1 text-center">Profile</span>
          </button>
        </nav>
      )}
    </div>
  );
}

// --- Screens ---

const SplashScreen = () => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    exit={{ opacity: 0 }}
    className="flex-1 bg-gradient-to-br from-purple-600 to-pink-500 flex flex-col items-center justify-center text-white"
  >
    <motion.div
      initial={{ scale: 0.5, rotate: -20 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg"
    >
      <Heart className="text-pink-500 fill-pink-500" size={48} />
    </motion.div>
    <h1 className="text-3xl font-bold tracking-tight">Matru-Sneh</h1>
    <p className="text-purple-100 mt-2">Healthcare Mother's Guide</p>
  </motion.div>
);

const OnboardingScreen = ({ onNext }: { onNext: () => void }) => (
  <motion.div 
    initial={{ x: 300, opacity: 0 }} 
    animate={{ x: 0, opacity: 1 }} 
    exit={{ x: -300, opacity: 0 }}
    className="flex-1 p-8 flex flex-col items-center justify-center bg-white text-center"
  >
    <div className="w-64 h-64 bg-pink-50 rounded-full flex items-center justify-center mb-8">
      <Baby size={120} className="text-pink-400" />
    </div>
    <h2 className="text-2xl font-bold text-slate-800">Welcome to Matru-Sneh</h2>
    <p className="text-slate-500 mt-4 leading-relaxed">
      Your digital companion for a healthy pregnancy. Track baby growth, counts kicks, and get real-time medical reminders.
    </p>
    <button 
      onClick={onNext}
      className="mt-12 w-full py-4 bg-purple-600 text-white rounded-xl font-semibold shadow-lg hover:bg-purple-700 transition-colors"
    >
      Get Started
    </button>
  </motion.div>
);

const LoginScreen = ({ onLogin }: { onLogin: () => void }) => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    className="flex-1 p-8 flex flex-col justify-center bg-white"
  >
    <h2 className="text-3xl font-bold text-slate-800">Sign In</h2>
    <p className="text-slate-500 mt-2">Welcome back, Mother!</p>
    
    <div className="mt-8 space-y-4">
      <div>
        <label className="text-sm font-medium text-slate-700">Email Address</label>
        <input type="email" placeholder="mom@example.com" className="w-full mt-1 p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700">Password</label>
        <input type="password" placeholder="••••••••" className="w-full mt-1 p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none" />
      </div>
      <button 
        onClick={onLogin}
        className="w-full py-4 bg-purple-600 text-white rounded-xl font-semibold shadow-lg mt-4"
      >
        Sign In
      </button>
    </div>
  </motion.div>
);

const DashboardScreen = ({ navigate }: { navigate: (s: Screen) => void }) => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    className="flex-1 overflow-y-auto p-4 space-y-6"
  >
    <header className="flex justify-between items-center px-2">
      <div>
        <p className="text-slate-500 text-sm">Hello, Lakshmi</p>
        <h3 className="text-xl font-bold text-slate-800">Week 24 of Pregnancy</h3>
      </div>
      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
        <User size={20} />
      </div>
    </header>

    <div className="bg-gradient-to-r from-purple-600 to-pink-500 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
      <div className="relative z-10">
        <p className="text-purple-100 text-sm">Baby Development</p>
        <h4 className="text-lg font-bold mt-1">Your baby is big as a Pomegranate!</h4>
        <div className="mt-4 flex gap-4">
          <div className="bg-white/20 px-3 py-1 rounded-lg text-xs">Weight: 1.3 lbs</div>
          <div className="bg-white/20 px-3 py-1 rounded-lg text-xs">Length: 11.4 in</div>
        </div>
      </div>
      <Baby className="absolute -right-4 -bottom-4 text-white/10" size={140} />
    </div>

    <section className="grid grid-cols-2 gap-4">
      <FeatureCard title="Kick Counter" icon={<Heart />} color="bg-pink-100 text-pink-600" onClick={() => navigate('kick-counter')} />
      <FeatureCard title="Nutrition" icon={<Utensils />} color="bg-green-100 text-green-600" onClick={() => navigate('nutrition')} />
      <FeatureCard title="Reminders" icon={<Bell />} color="bg-blue-100 text-blue-600" onClick={() => {}} />
      <FeatureCard title="Emergency" icon={<AlertTriangle />} color="bg-red-100 text-red-600" onClick={() => navigate('emergency')} />
    </section>

    <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 mx-2">
      <h4 className="font-bold text-slate-800 mb-2">Daily Health Tip</h4>
      <p className="text-sm text-slate-600 italic">"Remember to drink at least 3 liters of water today and eat fiber-rich local greens like Spinach."</p>
    </section>
  </motion.div>
);

const FeatureCard = ({ title, icon, color, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`${color} p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-transform active:scale-95 text-center`}
  >
    <div className="p-2 bg-white/50 rounded-xl">{icon}</div>
    <span className="font-bold text-sm block">{title}</span>
  </button>
);

const KickCounter = ({ onBack }: { onBack: () => void }) => {
  const [count, setCount] = useState(0);
  const [lastKick, setLastKick] = useState<string | null>(null);

  const handleKick = () => {
    setCount(prev => prev + 1);
    setLastKick(new Date().toLocaleTimeString());
  };

  return (
    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex-1 bg-white p-6 flex flex-col">
      <button onClick={onBack} className="p-2 -ml-2 self-start"><ArrowLeft /></button>
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <Heart size={48} className="text-pink-500 animate-pulse mb-4" />
        <h2 className="text-2xl font-bold">Kick Counter</h2>
        <p className="text-slate-500 mb-8">Count baby's movements today</p>
        
        <div className="text-8xl font-black text-purple-600 mb-12">{count}</div>
        
        <button 
          onClick={handleKick}
          className="w-48 h-48 bg-pink-500 text-white rounded-full shadow-[0_15px_60px_-15px_rgba(236,72,153,0.3)] flex items-center justify-center text-2xl font-bold active:scale-90 transition-transform"
        >
          TAP
        </button>
        
        {lastKick && (
          <p className="mt-8 text-sm text-slate-400">Last kick detected at {lastKick}</p>
        )}
      </div>
    </motion.div>
  );
};

const NutritionScreen = ({ onBack }: { onBack: () => void }) => {
  const foods = ["Spinage & Beans", "Fresh Milk", "Iron Supplements", "Fresh Fruits", "Ragi Malt"];
  return (
    <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex-1 bg-white p-6">
      <button onClick={onBack} className="p-2 -ml-2 mb-4"><ArrowLeft /></button>
      <h2 className="text-2xl font-bold mb-6">Nutrition Guide</h2>
      <div className="space-y-4">
        {foods.map(food => (
          <div key={food} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
              <Utensils size={20} />
            </div>
            <span className="font-medium flex-1">{food}</span>
            <input type="checkbox" className="w-5 h-5 accent-purple-600 cursor-pointer" />
          </div>
        ))}
      </div>
    </motion.div>
  );
};

const EmergencyScreen = ({ onBack }: { onBack: () => void }) => (
  <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex-1 bg-red-600 text-white p-8 flex flex-col">
    <button onClick={onBack} className="p-2 -ml-2 self-start"><ArrowLeft /></button>
    <div className="flex-1 flex flex-col items-center justify-center text-center">
      <AlertTriangle size={80} className="mb-6 animate-bounce" />
      <h1 className="text-4xl font-black mb-4 tracking-tighter">DANGER SIGNS</h1>
      <ul className="text-lg space-y-4 mb-8 font-medium">
        <li>• Heavy Bleeding</li>
        <li>• Severe Headache</li>
        <li>• High Fever</li>
        <li>• Low Baby Movement</li>
      </ul>
      <h2 className="text-xl font-bold mb-12">GO TO HOSPITAL IMMEDIATELY</h2>
      
      <button className="w-full bg-white text-red-600 py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 shadow-2xl transition hover:bg-slate-100">
        <Phone /> CALL AMBULANCE
      </button>
    </div>
  </motion.div>
);

const ChatScreen = ({ onBack }: { onBack: () => void }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { text: "Hello Mother! I am your Matru-Sneh Assistant. How can I help you today?", isUser: false }
  ]);

  const send = () => {
    if (!input) return;
    setMessages([...messages, { text: input, isUser: true }]);
    const currentInput = input;
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { text: `It's completely normal to feel ${currentInput} during pregnancy. However, if you feel any sharp pain, please consult your doctor.`, isUser: false }]);
    }, 1000);
  };

  return (
    <motion.div className="flex-1 bg-white flex flex-col">
      <header className="p-4 border-b border-slate-100 flex items-center gap-4 bg-purple-600 text-white">
        <button onClick={onBack} className="p-1"><ArrowLeft size={20} /></button>
        <h2 className="font-bold">Health Assistant</h2>
      </header>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.isUser ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl ${m.isUser ? 'bg-purple-600 text-white rounded-br-none' : 'bg-slate-100 text-slate-800 rounded-bl-none'}`}>
              <p className="text-sm">{m.text}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-slate-100 flex gap-2">
        <input 
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && send()}
          placeholder="Ask a question..."
          className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-0 outline-none"
        />
        <button onClick={send} className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center shadow-lg"><Send size={18} /></button>
      </div>
    </motion.div>
  );
};

const ProfileScreen = ({ onBack, onLogout }: any) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 bg-white flex flex-col">
     <header className="p-4 flex items-center justify-between border-b border-slate-100">
        <button onClick={onBack} className="p-1"><ArrowLeft size={20} /></button>
        <h2 className="font-bold">Mother's Profile</h2>
        <Settings size={20} className="text-slate-400" />
     </header>
     <div className="p-6 flex-1 flex flex-col items-center">
        <div className="w-24 h-24 bg-pink-100 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-xl">
          <User size={48} className="text-pink-500" />
        </div>
        <h3 className="text-xl font-bold">Lakshmi Gowda</h3>
        <p className="text-slate-400 text-sm">26 Years • O+ Positive</p>
        
        <div className="mt-8 w-full space-y-4 flex-1">
           <ProfileItem label="Pregnancy Month" value="6th Month" />
           <ProfileItem label="Weight" value="62.5 kg" />
           <ProfileItem label="Last Check-up" value="12 May 2024" />
           <ProfileItem label="Medical Notes" value="Iron deficiency detected" />
        </div>

        <button 
          onClick={onLogout}
          className="w-full text-red-500 font-bold flex items-center justify-center gap-2 py-4 rounded-xl border border-red-100 hover:bg-red-50 transition"
        >
          <LogOut size={18} /> Logout
        </button>
     </div>
  </motion.div>
);

const ProfileItem = ({ label, value }: any) => (
  <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
    <span className="text-slate-500 text-sm font-medium">{label}</span>
    <span className="font-bold text-slate-800">{value}</span>
  </div>
);
