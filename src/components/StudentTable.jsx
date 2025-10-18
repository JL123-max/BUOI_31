import React from "react";

export default function StudentTable({ rows, onEdit, onRemove }) {
  if (!rows || rows.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-slate-400">
        Chưa có dữ liệu. Hãy thêm sinh viên ở trên.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse text-sm">
        <thead>
          <tr className="bg-slate-50 text-left text-slate-600">
            <th className="border-y p-2">Mã SV</th>
            <th className="border-y p-2">Họ tên</th>
            <th className="border-y p-2">Số điện thoại</th>
            <th className="border-y p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((s, idx) => (
            <tr
              key={s.studentId}
              className={idx % 2 ? "bg-white" : "bg-slate-50/40"}
            >
              <td className="border-y p-2">{s.studentId}</td>
              <td className="border-y p-2">{s.fullName}</td>
              <td className="border-y p-2">{s.phone}</td>
              <td className="border-y p-2">{s.email}</td>
              <td className="border-y p-2">
                <div className="flex items-center justify-center gap-2">
                  <button
                    className="rounded-lg bg-emerald-600 px-3 py-1 text-xs font-medium text-white hover:bg-emerald-700"
                    onClick={() => onEdit?.(s.studentId)}
                  >
                    Sửa
                  </button>
                  <button
                    className="rounded-lg bg-rose-600 px-3 py-1 text-xs font-medium text-white hover:bg-rose-700"
                    onClick={() => onRemove?.(s.studentId)}
                  >
                    Xoá
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
