import React, { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentTable from "./components/StudentTable.jsx";

export default function App() {
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const currentEditing = useMemo(
    () => students.find((s) => s.studentId === editingId) || null,
    [students, editingId]
  );

  const handleUpsert = (data) => {
    setStudents((prev) => {
      const exists = prev.some((s) => s.studentId === data.studentId);
      if (exists)
        return prev.map((s) =>
          s.studentId === data.studentId ? { ...data } : s
        );
      return [...prev, data];
    });
    setEditingId(null);
  };

  const handleEdit = (studentId) => setEditingId(studentId);

  const handleRemove = (studentId) => {
    setStudents((prev) => prev.filter((s) => s.studentId !== studentId));
    if (editingId === studentId) setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-5xl">
        <Header />

        <div className="rounded-2xl bg-white shadow-md">
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="text-lg font-semibold">Thông tin sinh viên</h2>
          </div>

          <StudentForm
            key={editingId || "new"}
            initialValues={currentEditing}
            onSubmit={handleUpsert}
            onCancel={() => setEditingId(null)}
          />

          <div className="border-t p-4">
            <h3 className="mb-3 text-base font-semibold">
              Danh sách sinh viên
            </h3>
            <StudentTable
              rows={students}
              onEdit={handleEdit}
              onRemove={handleRemove}
            />
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}
