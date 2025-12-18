import { useState } from "react";
import employeesData from "./data";
import Header from "./components/Header";
import EmployeeList from "./components/EmployeeList";
import EmployeeDetails from "./components/EmployeeDetails";
import AddEmployeeForm from "./components/AddEmployeeForm";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState(employeesData);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [search, setSearch] = useState("");

  const addEmployee = (emp) => {
    setEmployees([...employees, { ...emp, id: Date.now() }]);
    setShowForm(false);
  };

  const updateEmployee = (emp) => {
    setEmployees(employees.map(e => e.id === emp.id ? emp : e));
    setEditingEmployee(null);
    setShowForm(false);
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter(e => e.id !== id));
    if (selectedEmployee?.id === id) setSelectedEmployee(null);
  };

  const filteredEmployees = employees.filter(emp => {
    const matchSearch =
      emp.firstName.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase());


    return matchSearch 
  });

  return (
    <div className="app">
      <Header
        onAdd={() => {
          setEditingEmployee(null);
          setShowForm(true);
        }}
        search={search}
        setSearch={setSearch}
      />

      <div className="employees">
        <EmployeeList
          employees={filteredEmployees}
          onSelect={setSelectedEmployee}
          onDelete={deleteEmployee}
          onEdit={(emp) => {
            setEditingEmployee(emp);
            setShowForm(true);
          }}
        />

        <EmployeeDetails employee={selectedEmployee} />
      </div>

      {showForm && (
        <AddEmployeeForm
          onAdd={addEmployee}
          onUpdate={updateEmployee}
          editingEmployee={editingEmployee}
          onClose={() => {
            setShowForm(false);
            setEditingEmployee(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
