import { useState } from 'react';
import { 
  BookOpen, 
  Terminal, 
  ShieldCheck, 
  Cpu, 
  ChevronRight,
  CheckCircle2,
  XCircle,
  Award
} from 'lucide-react';

const MODULES = [
  {
    id: 1,
    name: "Community & Careers",
    icon: BookOpen,
    questions: [
      {
        q: "Who is the original creator of the Linux kernel?",
        options: ["Bill Gates", "Linus Torvalds", "Richard Stallman", "Steve Jobs"],
        correct: 1
      }
    ]
  },
  {
    id: 5,
    name: "Security & Permissions",
    icon: ShieldCheck,
    questions: [
      {
        q: "Which command allows an 'On-Call Observer' to execute a single command with root privileges?",
        options: ["root", "admin", "sudo", "execute!"],
        correct: 2
      }
    ]
  }
];

function App() {
  const [activeModule, setActiveModule] = useState<any>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const handleAnswer = (index: number) => {
    if (index === activeModule.questions[currentQuestion].correct) {
      setScore(score + 1);
    }
    
    if (currentQuestion + 1 < activeModule.questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setCompleted(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] font-sans p-8">
      <header className="max-w-4xl mx-auto mb-12 border-b border-white/5 pb-8">
        <h1 className="text-4xl font-light tracking-[10px] uppercase text-[#b9f2ff]">Sudo Academy</h1>
        <p className="text-[10px] font-bold uppercase tracking-[4px] text-zinc-600 mt-2">Industrial Proof of Competence // LPI-010-160</p>
      </header>

      <main className="max-w-4xl mx-auto">
        {!activeModule ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MODULES.map(m => (
              <div key={m.id} onClick={() => setActiveModule(m)} className="bg-black border border-white/5 p-8 rounded-xl cursor-pointer hover:border-[#b9f2ff]/30 transition-all group">
                <m.icon className="text-[#b9f2ff] mb-4" size={32} />
                <h3 className="text-xl font-bold uppercase tracking-widest">{m.name}</h3>
                <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-[2px] mt-2">Module 0{m.id}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-black border border-[#b9f2ff]/20 p-12 rounded-2xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-[#b9f2ff]/10">
                <div className="h-full bg-[#b9f2ff]" style={{width: `${((currentQuestion + (completed ? 1 : 0)) / activeModule.questions.length) * 100}%`}} />
            </div>

            {!completed ? (
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">{activeModule.name}</span>
                    <span className="text-[10px] font-mono text-[#b9f2ff]">Question {currentQuestion + 1}/{activeModule.questions.length}</span>
                </div>
                <h2 className="text-2xl font-light leading-relaxed">"{activeModule.questions[currentQuestion].q}"</h2>
                <div className="grid gap-4">
                  {activeModule.questions[currentQuestion].options.map((opt: string, i: number) => (
                    <button key={i} onClick={() => handleAnswer(i)} className="text-left p-6 bg-white/5 border border-white/10 rounded-lg hover:bg-[#b9f2ff] hover:text-black transition-all font-bold uppercase text-xs tracking-widest">
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center space-y-8 py-12">
                <Award className="text-[#50c878] mx-auto" size={64} />
                <h2 className="text-3xl font-bold uppercase tracking-[4px]">Verified ✓</h2>
                <p className="text-zinc-500 italic">You have successfully completed the {activeModule.name} module. Your competence is etched.</p>
                <button onClick={() => { setActiveModule(null); setCompleted(false); setCurrentQuestion(0); }} className="px-12 py-4 bg-[#b9f2ff] text-black font-black uppercase tracking-widest rounded-lg">Return to Strata</button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
