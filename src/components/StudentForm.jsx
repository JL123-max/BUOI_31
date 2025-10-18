import React from "react";
import { useForm } from "react-hook-form";
import Field from "./Field.jsx";
import { inputClass } from "../utils/ui.js";

export default function StudentForm({ initialValues, onSubmit, onCancel }) {
  const isEditing = Boolean(initialValues);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: initialValues || {
      studentId: "",
      fullName: "",
      phone: "",
      email: "",
    },
    mode: "onBlur",
  });

  const submit = (data) => {
    onSubmit(data);
    reset({ studentId: "", fullName: "", phone: "", email: "" });
  };

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="space-y-4 p-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Field
          label="Mã SV"
          htmlFor="studentId"
          error={errors.studentId?.message}
        >
          <input
            id="studentId"
            type="text"
            className={inputClass(errors.studentId)}
            placeholder="VD: 12345"
            disabled={isEditing}
            {...register("studentId", {
              required: "Vui lòng nhập mã sinh viên",
              pattern: { value: /^[0-9]+$/, message: "Mã SV chỉ gồm số" },
              maxLength: { value: 10, message: "Tối đa 10 ký tự" },
            })}
          />
        </Field>

        <Field
          label="Họ tên"
          htmlFor="fullName"
          error={errors.fullName?.message}
        >
          <input
            id="fullName"
            type="text"
            className={inputClass(errors.fullName)}
            placeholder="Nguyễn Văn A"
            {...register("fullName", {
              required: "Vui lòng nhập họ tên",
              minLength: { value: 2, message: "Ít nhất 2 ký tự" },
            })}
          />
        </Field>
        <Field
          label="Số điện thoại"
          htmlFor="phone"
          error={errors.phone?.message}
        >
          <input
            id="phone"
            type="tel"
            className={inputClass(errors.phone)}
            placeholder="0983123456"
            {...register("phone", {
              required: "Vui lòng nhập số điện thoại",
              pattern: {
                value: /^(0|\+?84)[0-9]{8,10}$/,
                message: "SĐT không hợp lệ",
              },
            })}
          />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            className={inputClass(errors.email)}
            placeholder="nguyenvana@gmail.com"
            {...register("email", {
              required: "Vui lòng nhập email",
              pattern: {
                value:
                  /^(?:[a-zA-Z0-9_'^&+%!-]+\.)*[a-zA-Z0-9_'^&+%!-]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/,
                message: "Email không hợp lệ",
              },
            })}
          />
        </Field>
      </div>
      <div className="flex gap-3 pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-green-600 px-4 py-2 text-white shadow hover:bg-green-700 disabled:opacity-50"
        >
          {isEditing ? "Lưu thay đổi" : "Thêm sinh viên"}
        </button>
        <button
          type="button"
          onClick={() => (
            reset(
              initialValues || {
                studentId: "",
                fullName: "",
                phone: "",
                email: "",
              }
            ),
            onCancel?.()
          )}
          className="rounded-xl border border-slate-300 px-4 py-2 text-slate-700 hover:bg-yellow-300"
        >
          Làm mới
        </button>
      </div>
    </form>
  );
}
