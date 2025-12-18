function EmployeeList({ employees, onSelect, onDelete, onEdit }) {
  return (
    <div className="employees__names">
      <div className="employees__names--title">Employee List</div>

      <div className="employees__names--list">
        {employees.map(emp => (
          <div
            key={emp.id}
            className="employees__names--item"
            onClick={() => onSelect(emp)}
          >
            <span>{emp.firstName} {emp.lastName}</span>

            <div className="employee-actions">
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(emp);
                }}
              >✏️</span>

              <span
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(emp.id);
                }}
              >❌</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EmployeeList;
