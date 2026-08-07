import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialEmployees = [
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
