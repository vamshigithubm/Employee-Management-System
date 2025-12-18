import { useState, useEffect } from "react";

function AddEmployeeForm({ onAdd, onUpdate, editingEmployee, onClose }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    imageUrl: "",
    email: "",
    contact: "",
    address: "",
    dob: "",
  });

  useEffect(() => {
    if (editingEmployee) setForm(editingEmployee);
  }, [editingEmployee]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    editingEmployee ? onUpdate(form) : onAdd(form);
  };

  return (
    <div className="addEmployee" onClick={onClose}>
      <form
        className="addEmployee_create"
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <h3>{editingEmployee ? "Edit Employee" : "Add Employee"}</h3>

        <div>
          <input name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} required />
          <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} required />
        </div>

        <input name="imageUrl" placeholder="Image URL" value={form.imageUrl} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="contact" placeholder="Contact" value={form.contact} onChange={handleChange} required />
        <input name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
        <input type="date" name="dob" value={form.dob} onChange={handleChange} required />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default AddEmployeeForm;
