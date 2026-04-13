"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function App() {
  const [subjects, setSubjects] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    fetchSubjects();

    // detectar móvil
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const fetchSubjects = async () => {
    const { data } = await supabase.from("subjects").select("*");
    setSubjects(data as any || []);
  };

  const updateStatus = async (id: any, current: any, newStatus: any) => {
    const finalStatus = current === newStatus ? "pending" : newStatus;

    await supabase
      .from("subjects")
      .update({ status: finalStatus })
      .eq("id", id);

    fetchSubjects();
  };

  // 📊 progreso total
  const total = subjects.length;
  const passed = subjects.filter((s: any) => s.status === "passed").length;
  const progress = total ? Math.round((passed / total) * 100) : 0;

  // 🧠 agrupar por semestre
  const grouped: any = subjects.reduce((acc: any, subj: any) => {
    if (!acc[subj.semester]) acc[subj.semester] = [];
    acc[subj.semester].push(subj);
    return acc;
  }, {});

  // 🔢 ORDEN BASE (SIEMPRE)
  const semesterOrder = [
    "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"
  ];

  // 🧠 ordenar según dispositivo
  const sortedSemesters = semesterOrder
    .filter((sem: any) => grouped[sem])
    .sort((a, b) => {
      if (!isMobile) return 0; // 💻 NO CAMBIAR ORDEN

      const isComplete = (sem: any) =>
        grouped[sem].every((s: any) => s.status === "passed");

      return isComplete(a) - isComplete(b);
    });

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-4 pb-28">
      <h1 className="text-3xl text-center font-bold mb-8 text-purple-400">
        Progreso de Ani 💜
      </h1>

      {/* SEMESTRES */}
      {sortedSemesters.map((sem) => {
        const allPassed = grouped[sem].every(
          (s: any) => s.status === "passed"
        );

        return (
          <div key={sem} className="mb-10">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg text-purple-300">
                Semestre {sem}
              </h2>

              {allPassed && (
                <span className="text-xs text-green-400">
                  ✅ Completado
                </span>
              )}
            </div>

            {allPassed && (
              <p className="text-green-400 text-xs mb-3">
                Todos los ramos aprobados 🎉
              </p>
            )}

            {/* GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {grouped[sem].map((subj: any) => (
                <div
                  key={subj.id}
                  className={`p-4 rounded-2xl shadow-lg border backdrop-blur-md transition hover:scale-[1.02]

                  ${subj.status === "passed"
                      ? "bg-green-500/30 border-green-400/40"
                      : subj.status === "failed"
                        ? "bg-red-500/30 border-red-400/40"
                        : "bg-white/5 border-white/10"
                    }
                  `}
                >
                  <p className="text-sm font-medium mb-3">
                    {subj.name}
                  </p>

                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        updateStatus(subj.id, subj.status, "passed")
                      }
                      className="flex-1 bg-green-500 hover:bg-green-600 text-xs py-1 rounded-lg"
                    >
                      ✔
                    </button>

                    <button
                      onClick={() =>
                        updateStatus(subj.id, subj.status, "failed")
                      }
                      className="flex-1 bg-red-500 hover:bg-red-600 text-xs py-1 rounded-lg"
                    >
                      ✘
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* PROGRESS */}
      <div className="fixed bottom-0 left-0 w-full p-4">
        <div className="bg-[#1e293b] p-4 rounded-2xl">
          <div className="bg-white/10 h-3 rounded-full">
            <div
              className="bg-purple-500 h-3 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="text-center text-sm mt-2 text-purple-300">
            {progress}% completado
          </p>
        </div>
      </div>
    </div>
  );
}