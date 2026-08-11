import { configureStore } from "@reduxjs/toolkit";
import employeesReducer, { extraDummyEmployees } from "./employeesSlice";

const employeesStorageKey = "task-dashboard-employees";

const loadEmployeesState = () => {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    const savedEmployees = window.localStorage.getItem(employeesStorageKey);

    if (!savedEmployees) {
      return undefined;
    }

    const parsedEmployees = JSON.parse(savedEmployees);
    const savedEmployeeIds = new Set(
      parsedEmployees.map((employee) => employee.id),
    );
    const missingDummyEmployees = extraDummyEmployees.filter(
      (employee) => !savedEmployeeIds.has(employee.id),
    );

    return {
      employees: {
        employees: [...parsedEmployees, ...missingDummyEmployees],
      },
    };
  } catch (error) {
    console.warn("Unable to load saved employees", error);
    return undefined;
  }
};

export const store = configureStore({
  reducer: {
    employees: employeesReducer,
  },
  preloadedState: loadEmployeesState(),
});

store.subscribe(() => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(
      employeesStorageKey,
      JSON.stringify(store.getState().employees.employees),
    );
  } catch (error) {
    console.warn("Unable to save employees", error);
  }
});
