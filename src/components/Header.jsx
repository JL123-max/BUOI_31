import React from "react";

function Logo() {
  return (
    <div className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-white shadow">
      <span className="text-lg font-bold">SM</span>
    </div>
  );
}

export default function Header() {
  return (
    <div className="mb-4 flex items-center gap-3">
      <Logo />
      <div>
        <h1 className="text-2xl font-semibold">Student Management</h1>
      </div>
    </div>
  );
}
