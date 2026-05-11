import React from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { TaskCard } from "./components/cards/TaskCard";
import { NoteCard } from "./components/cards/NoteCard";
import { Card, CardHeader, CardTitle, CardContent } from "./components/ui/Card";

function App() {
  const tasks = [
    { title: "Review design system tokens", priority: "high", completed: false },
    { title: "Implement Framer Motion animations", priority: "medium", completed: true },
    { title: "Test sidepanel responsiveness", priority: "low", completed: false },
  ];

  const notes = [
    { title: "Arc Browser Aesthetics", excerpt: "Using blur and saturation for translucent panels creates a deeper sense of hierarchy.", date: "Today" },
    { title: "Linear Typography", excerpt: "Graphite backgrounds with high-contrast Inter text makes data heavy UIs feel light.", date: "Yesterday" },
  ];

  return (
    <Sidebar>
      {/* Overview Section */}
      <section className="flex flex-col gap-3">
        <h2 className="text-xs font-semibold text-[#71717a] uppercase tracking-wider pl-1">
          Tasks
        </h2>
        <Card>
          <CardContent className="p-2 space-y-1 mt-2">
            {tasks.map((task, idx) => (
              <TaskCard 
                key={idx} 
                index={idx}
                title={task.title} 
                priority={task.priority} 
                completed={task.completed} 
              />
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Notes Section */}
      <section className="flex flex-col gap-3">
        <h2 className="text-xs font-semibold text-[#71717a] uppercase tracking-wider pl-1 flex items-center justify-between">
          <span>Recent Notes</span>
          <button className="text-[#818cf8] hover:text-[#a5b4fc] transition-colors capitalize text-[10px] tracking-normal">View all</button>
        </h2>
        <div className="flex flex-col gap-3">
          {notes.map((note, idx) => (
            <NoteCard
              key={idx}
              index={idx}
              title={note.title}
              excerpt={note.excerpt}
              date={note.date}
            />
          ))}
        </div>
      </section>

      {/* AI Assistant Section */}
      <section className="mt-2">
        <Card className="bg-gradient-to-br from-[rgba(129,140,248,0.1)] to-[rgba(96,165,250,0.05)] border-[#818cf8]/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#818cf8] rounded-full mix-blend-screen filter blur-[64px] opacity-20 pointer-events-none"></div>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#818cf8] flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#818cf8] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#818cf8]"></span>
              </span>
              AI Assistant
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-[#a1a1aa] leading-relaxed">
              Your UI looks amazing. The liquid glass aesthetics combined with the graphite theme give it a highly premium feel similar to top-tier productivity apps.
            </p>
          </CardContent>
        </Card>
      </section>
    </Sidebar>
  );
}

export default App;
