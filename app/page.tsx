"use client";

import { useState, useEffect } from "react";

interface Appointment {
  id: number;
  name: string;
  type: "เรียน" | "ทั่วไป";
  date: string;
  time: string;
}

const typeColors: Record<string, { bg: string; border: string; badge: string }> = {
  เรียน: {
    bg: "bg-blue-50",
    border: "border-l-blue-500",
    badge: "bg-blue-500 text-white",
  },
  ทั่วไป: {
    bg: "bg-green-50",
    border: "border-l-green-500",
    badge: "bg-green-500 text-white",
  },
};

export default function Home() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [form, setForm] = useState({ name: "", type: "เรียน" as Appointment["type"], date: "", time: "" });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("appointments");
    if (saved) {
      setAppointments(JSON.parse(saved));
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("appointments", JSON.stringify(appointments));
    }
  }, [appointments, loaded]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.date || !form.time) return;

    const newAppointment: Appointment = {
      id: Date.now(),
      name: form.name,
      type: form.type,
      date: form.date,
      time: form.time,
    };

    setAppointments((prev) => [newAppointment, ...prev]);
    setForm({ name: "", type: "เรียน", date: "", time: "" });
  };

  const handleDelete = (id: number) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" });
  };

  if (!loaded) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center text-slate-800 mb-8">
          📅 ระบบจัดการการนัดหมาย
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-[380px] shrink-0">
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200">
              <h2 className="text-lg font-semibold text-slate-700 mb-5 flex items-center gap-2">
                <span className="bg-indigo-100 text-indigo-600 p-2 rounded-lg">✏️</span>
                เพิ่มนัดหมายใหม่
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1.5">ชื่อผู้จอง</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="กรอกชื่อ-นามสกุล"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-slate-800 placeholder:text-slate-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1.5">ประเภทการนัด</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value as Appointment["type"] })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-slate-800 bg-white"
                  >
                    <option value="เรียน">📚 นัดเรียน</option>
                    <option value="ทั่วไป">📋 นัดทั่วไป</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1.5">วันที่</label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1.5">เวลา</label>
                    <input
                      type="time"
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition text-slate-800"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors shadow-md hover:shadow-lg active:scale-[0.98]"
                >
                  + เพิ่มนัดหมาย
                </button>
              </form>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-semibold text-slate-700 mb-5 flex items-center gap-2">
              <span className="bg-slate-100 text-slate-600 p-2 rounded-lg">📋</span>
              รายการนัดหมายทั้งหมด
              <span className="bg-indigo-100 text-indigo-600 text-sm px-2.5 py-0.5 rounded-full font-medium">
                {appointments.length}
              </span>
            </h2>

            {appointments.length === 0 ? (
              <div className="bg-white rounded-2xl shadow-sm border border-dashed border-slate-300 p-12 text-center">
                <div className="text-5xl mb-4">📭</div>
                <p className="text-slate-500 text-lg">ยังไม่มีนัดหมาย</p>
                <p className="text-slate-400 text-sm mt-1">เริ่มกรอกฟอร์มด้านซ้ายเพื่อเพิ่มนัดหมายใหม่</p>
              </div>
            ) : (
              <div className="space-y-4">
                {appointments.map((apt) => {
                  const colors = typeColors[apt.type];
                  return (
                    <div
                      key={apt.id}
                      className={`${colors.bg} border-l-4 ${colors.border} rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow group`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <span className={`${colors.badge} text-xs font-semibold px-2.5 py-1 rounded-full`}>
                              {apt.type === "เรียน" ? "📚" : "📋"} {apt.type}
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-slate-800 truncate">{apt.name}</h3>
                          <div className="flex items-center gap-4 mt-2 text-sm text-slate-600 flex-wrap">
                            <span className="flex items-center gap-1">
                              🗓️ {formatDate(apt.date)}
                            </span>
                            <span className="flex items-center gap-1">
                              ⏰ {apt.time} น.
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDelete(apt.id)}
                          className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-all"
                          title="ลบ"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
