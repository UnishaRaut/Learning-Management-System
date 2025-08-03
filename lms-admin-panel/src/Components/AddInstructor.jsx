import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addInstructor } from "../Features/instructor/instructorSlice";
import { toast } from "sonner";

const AddInstructor = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.instructor);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      return toast.error("All fields are required");
    }
    try {
      await dispatch(addInstructor(form)).unwrap();
      toast.success("Instructor created!");
      setForm({ name: "", email: "", password: "" });
    } catch (error) {
      toast.error(error || "Failed to add instructor");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 space-y-4" autoComplete="off">
  <input
    type="text"
    name="name"
    placeholder="Name"
    value={form.name}
    onChange={handleChange}
    autoComplete="off"
    className="w-full border px-3 py-2 rounded"
  />
  <input
    type="email"
    name="email"
    placeholder="Email"
    value={form.email}
    onChange={handleChange}
    autoComplete="off"
    className="w-full border px-3 py-2 rounded"
  />
  <input
    type="password"
    name="password"
    placeholder="Password"
    value={form.password}
    onChange={handleChange}
    autoComplete="new-password" // specific fix for password autofill
    className="w-full border px-3 py-2 rounded"
  />
  <button
    type="submit"
    disabled={loading}
    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-green-700"
  >
    {loading ? "Creating..." : "Add Instructor"}
  </button>
</form>

  );
};

export default AddInstructor;
