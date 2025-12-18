🧑‍💼 Employee Management System

A frontend-focused Employee Management System built using React.js, allowing users to manage employee records with full CRUD functionality, search, and a clean admin-style UI.

🔗 Live Demo: https://employee-management-system-nine-rho.vercel.app/

🚀 Features

Add new employees using a modal form

Edit existing employee details

Delete employees

Search employees by name or email

View employee details with avatar fallback

Reusable form for Add & Edit

Clean two-column dashboard layout

Fully responsive and production-ready UI

🛠️ Tech Stack

Frontend: React.js, JavaScript (ES6+)

Styling: CSS (Flexbox, Grid)

State Management: React Hooks (useState, useEffect)

Deployment: Vercel

📂 Project Structure
src/
 ├── App.js
 ├── App.css
 ├── data.js
 └── components/
      ├── Header.js
      ├── EmployeeList.js
      ├── EmployeeDetails.js
      └── AddEmployeeForm.js
public/
 └── avatar.png

🧠 Key Implementation Details

State Lifting: Centralized employee state managed in App.js

Reusable Modal Form: Same form used for both adding and editing employees

Controlled Inputs: Ensures predictable form behavior

Event Handling: Prevented event bubbling for edit/delete actions

Defensive Rendering: Safe handling of missing data and initial renders

Asset Handling: Default avatar served from public/ for reliability

▶️ Getting Started Locally

Clone the repository

git clone https://github.com/<your-username>/<repo-name>.git


Install dependencies

npm install


Start the development server

npm start


Open

http://localhost:3000

📌 Future Enhancements (Optional)

Persist data using localStorage

Add pagination for large datasets

Convert to Next.js

Add role-based access
