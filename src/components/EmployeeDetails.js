function EmployeeDetails({ employee }) {
  if (!employee) {
    return (
      <div className="employees__single">
        <div className="employees__single--title">Employee Information</div>
        <div className="employees__single--info">
          <img src="/avatar.png" alt="avatar" />
          <span>Select an employee</span>
        </div>
      </div>
    );
  }

  return (
    <div className="employees__single">
      <div className="employees__single--title">Employee Information</div>

      <div className="employees__single--info">
        <img src={employee.imageUrl || "/avatar.png"} alt="avatar" />
        <span>{employee.firstName} {employee.lastName}</span>
        <span>{employee.address}</span>
        <span>{employee.email}</span>
        <span>Mobile - {employee.contact}</span>
        <span>DOB - {employee.dob}</span>
      </div>
    </div>
  );
}

export default EmployeeDetails;
