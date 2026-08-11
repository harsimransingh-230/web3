// import { createSlice, nanoid } from "@reduxjs/toolkit";

// const baseEmployees = [
//   {
//     id: "emp-101",
//     name: "Aarav Mehta",
//     email: "aarav.mehta@example.com",
//     department: "Engineering",
//     role: "Frontend Developer",
//     status: "Active",
//     salary: 92000,
//     joined: "2024-02-12",
//   },
//   {
//     id: "emp-102",
//     name: "Maya Kapoor",
//     email: "maya.kapoor@example.com",
//     department: "Product",
//     role: "Product Manager",
//     status: "Active",
//     salary: 108000,
//     joined: "2023-09-18",
//   },
//   {
//     id: "emp-103",
//     name: "Noah Wilson",
//     email: "noah.wilson@example.com",
//     department: "Design",
//     role: "UX Designer",
//     status: "On Leave",
//     salary: 86000,
//     joined: "2022-11-04",
//   },
//   {
//     id: "emp-104",
//     name: "Sara Ali",
//     email: "sara.ali@example.com",
//     department: "Human Resources",
//     role: "HR Specialist",
//     status: "Active",
//     salary: 72000,
//     joined: "2021-06-23",
//   },
//   {
//     id: "emp-105",
//     name: "Liam Chen",
//     email: "liam.chen@example.com",
//     department: "Engineering",
//     role: "Backend Developer",
//     status: "Inactive",
//     salary: 98000,
//     joined: "2020-12-01",
//   },
//   {
//     id: "emp-106",
//     name: "Priya Sharma",
//     email: "priya.sharma@example.com",
//     department: "Finance",
//     role: "Finance Analyst",
//     status: "Active",
//     salary: 79000,
//     joined: "2023-03-15",
//   },
//   {
//     id: "emp-107",
//     name: "Ethan Brown",
//     email: "ethan.brown@example.com",
//     department: "Sales",
//     role: "Account Executive",
//     status: "Active",
//     salary: 84000,
//     joined: "2024-07-29",
//   },
//   {
//     id: "emp-108",
//     name: "Anika Rao",
//     email: "anika.rao@example.com",
//     department: "Marketing",
//     role: "Growth Marketer",
//     status: "On Leave",
//     salary: 76000,
//     joined: "2022-04-08",
//   },
// ];

// const departments = [
//   "Engineering",
//   "Product",
//   "Design",
//   "Human Resources",
//   "Finance",
//   "Sales",
//   "Marketing",
// ];

// const roles = [
//   "Software Engineer",
//   "QA Analyst",
//   "Product Analyst",
//   "UI Designer",
//   "Recruiter",
//   "Payroll Specialist",
//   "Sales Coordinator",
//   "Marketing Associate",
//   "DevOps Engineer",
//   "Customer Success Manager",
// ];

// const statuses = ["Active", "Active", "Active", "On Leave", "Inactive"];

// export const extraDummyEmployees = Array.from({ length: 50 }, (_, index) => {
//   const employeeNumber = 109 + index;
//   const paddedNumber = String(employeeNumber).padStart(3, "0");

//   return {
//     id: `emp-${paddedNumber}`,
//     name: `Dummy Employee ${paddedNumber}`,
//     email: `dummy.employee.${paddedNumber}@example.com`,
//     department: departments[index % departments.length],
//     role: roles[index % roles.length],
//     status: statuses[index % statuses.length],
//     salary: 64000 + (index % 18) * 3500,
//     joined: `202${index % 5}-${String((index % 12) + 1).padStart(2, "0")}-${String(
//       (index % 27) + 1,
//     ).padStart(2, "0")}`,
//   };
// });

// export const initialEmployees = [...baseEmployees, ...extraDummyEmployees];

// const employeesSlice = createSlice({
//   name: "employees",
//   initialState: {
//     employees: initialEmployees,
//   },
//   reducers: {
//     addEmployee: {
//       reducer(state, action) {
//         state.employees.unshift(action.payload);
//       },
//       prepare(employee) {
//         return {
//           payload: {
//             ...employee,
//             id: nanoid(),
//             salary: Number(employee.salary),
//           },
//         };
//       },
//     },
//     updateEmployee(state, action) {
//       const index = state.employees.findIndex(
//         (employee) => employee.id === action.payload.id,
//       );

//       if (index !== -1) {
//         state.employees[index] = {
//           ...action.payload,
//           salary: Number(action.payload.salary),
//         };
//       }
//     },
//     deleteEmployee(state, action) {
//       state.employees = state.employees.filter(
//         (employee) => employee.id !== action.payload,
//       );
//     },
//   },
// });

// export const { addEmployee, updateEmployee, deleteEmployee } =
//   employeesSlice.actions;

// export default employeesSlice.reducer;


import { createSlice, nanoid } from "@reduxjs/toolkit";

const baseEmployees = [
  {
    id: "emp-101",
    name: "Aarav Mehta",
    email: "aarav.mehta@example.com",
    department: "Engineering",
    role: "Frontend Developer",
    status: "Active",
    salary: 92000,
    joined: "2024-02-12",
  },
  {
    id: "emp-102",
    name: "Maya Kapoor",
    email: "maya.kapoor@example.com",
    department: "Product",
    role: "Product Manager",
    status: "Active",
    salary: 108000,
    joined: "2023-09-18",
  },
  {
    id: "emp-103",
    name: "Noah Wilson",
    email: "noah.wilson@example.com",
    department: "Design",
    role: "UX Designer",
    status: "On Leave",
    salary: 86000,
    joined: "2022-11-04",
  },
  {
    id: "emp-104",
    name: "Sara Ali",
    email: "sara.ali@example.com",
    department: "Human Resources",
    role: "HR Specialist",
    status: "Active",
    salary: 72000,
    joined: "2021-06-23",
  },
  {
    id: "emp-105",
    name: "Liam Chen",
    email: "liam.chen@example.com",
    department: "Engineering",
    role: "Backend Developer",
    status: "Inactive",
    salary: 98000,
    joined: "2020-12-01",
  },
  {
    id: "emp-106",
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    department: "Finance",
    role: "Finance Analyst",
    status: "Active",
    salary: 79000,
    joined: "2023-03-15",
  },
  {
    id: "emp-107",
    name: "Ethan Brown",
    email: "ethan.brown@example.com",
    department: "Sales",
    role: "Account Executive",
    status: "Active",
    salary: 84000,
    joined: "2024-07-29",
  },
  {
    id: "emp-108",
    name: "Anika Rao",
    email: "anika.rao@example.com",
    department: "Marketing",
    role: "Growth Marketer",
    status: "On Leave",
    salary: 76000,
    joined: "2022-04-08",
  },
];

const departments = [
  "Engineering",
  "Product",
  "Design",
  "Human Resources",
  "Finance",
  "Sales",
  "Marketing",
];

const roles = [
  "Software Engineer",
  "QA Analyst",
  "Product Analyst",
  "UI Designer",
  "Recruiter",
  "Payroll Specialist",
  "Sales Coordinator",
  "Marketing Associate",
  "DevOps Engineer",
  "Customer Success Manager",
];

// Weighted so "Active" shows up more often than the other statuses, same
// distribution style as the original 5-item array.
const statuses = ["Active", "Active", "Active", "On Leave", "Inactive"];

const firstNames = [
  "Aarav", "Maya", "Noah", "Sara", "Liam", "Priya", "Ethan", "Anika",
  "Ravi", "Zara", "Wei", "Fatima", "Diego", "Elena", "Kenji", "Isla",
  "Omar", "Chloe", "Arjun", "Nina", "Lucas", "Amara", "Yusuf", "Mia",
  "Rohan", "Sofia", "Hana", "Marcus", "Leila", "Owen", "Ingrid", "Tariq",
];

const lastNames = [
  "Mehta", "Kapoor", "Wilson", "Ali", "Chen", "Sharma", "Brown", "Rao",
  "Patel", "Khan", "Zhang", "Hassan", "Garcia", "Petrov", "Sato", "Murphy",
  "Farooq", "Bennett", "Singh", "Kumar", "Reyes", "Okafor", "Demir", "Novak",
  "Verma", "Rossi", "Suzuki", "Cole", "Haddad", "Reid", "Berg", "Malik",
];

// --- Dummy data generation --------------------------------------------------
// Tune TOTAL_EMPLOYEE_COUNT to test different scales:
//   1_000   -> mid-size list, still fine even without virtualization
//   50_000  -> the scale the virtualized table is actually built for
// Generation itself is a single O(n) loop building plain objects, so even
// 50k runs in a few milliseconds on app start — the cost you were avoiding
// lives in DOM rendering, not in creating this array.
const TOTAL_EMPLOYEE_COUNT = 50_000;

function generateDummyEmployees(count, startIndex = 0) {
  const generated = new Array(count);

  for (let i = 0; i < count; i += 1) {
    const n = startIndex + i;
    const employeeNumber = 109 + n;
    const paddedNumber = String(employeeNumber).padStart(6, "0");
    const firstName = firstNames[n % firstNames.length];
    const lastName = lastNames[(n + Math.floor(n / firstNames.length)) % lastNames.length];
    const year = 2019 + (n % 6);
    const month = String((n % 12) + 1).padStart(2, "0");
    const day = String((n % 27) + 1).padStart(2, "0");

    generated[i] = {
      id: `emp-${paddedNumber}`,
      name: `${firstName} ${lastName}`,
      email: `${firstName}.${lastName}.${paddedNumber}@example.com`.toLowerCase(),
      department: departments[n % departments.length],
      role: roles[n % roles.length],
      status: statuses[n % statuses.length],
      salary: 58000 + (n % 24) * 3250,
      joined: `${year}-${month}-${day}`,
    };
  }

  return generated;
}

export const extraDummyEmployees = generateDummyEmployees(
  Math.max(0, TOTAL_EMPLOYEE_COUNT - baseEmployees.length),
);

export const initialEmployees = [...baseEmployees, ...extraDummyEmployees];

const employeesSlice = createSlice({
  name: "employees",
  initialState: {
    employees: initialEmployees,
  },
  reducers: {
    addEmployee: {
      reducer(state, action) {
        state.employees.unshift(action.payload);
      },
      prepare(employee) {
        return {
          payload: {
            ...employee,
            id: nanoid(),
            salary: Number(employee.salary),
          },
        };
      },
    },
    updateEmployee(state, action) {
      const index = state.employees.findIndex(
        (employee) => employee.id === action.payload.id,
      );

      if (index !== -1) {
        state.employees[index] = {
          ...action.payload,
          salary: Number(action.payload.salary),
        };
      }
    },
    deleteEmployee(state, action) {
      state.employees = state.employees.filter(
        (employee) => employee.id !== action.payload,
      );
    },
  },
});

export const { addEmployee, updateEmployee, deleteEmployee } =
  employeesSlice.actions;

export default employeesSlice.reducer;