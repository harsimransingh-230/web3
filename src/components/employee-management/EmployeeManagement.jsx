// // import { useEffect, useMemo, useRef, useState } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import {
// //   FaEdit,
// //   FaPlus,
// //   FaSearch,
// //   FaSort,
// //   FaTrash,
// //   FaTimes,
// // } from "react-icons/fa";
// // import {
// //   addEmployee,
// //   deleteEmployee,
// //   updateEmployee,
// // } from "../../store/employeesSlice";
// // import "./EmployeeManagement.css";

// // const blankForm = {
// //   name: "",
// //   email: "",
// //   department: "",
// //   role: "",
// //   status: "Active",
// //   salary: "",
// //   joined: "",
// // };

// // const departments = [
// //   "Engineering",
// //   "Product",
// //   "Design",
// //   "Human Resources",
// //   "Finance",
// //   "Sales",
// //   "Marketing",
// // ];

// // const statuses = ["Active", "On Leave", "Inactive"];
// // const employeeBatchSize = 8;

// // const currencyFormatter = new Intl.NumberFormat("en-US", {
// //   style: "currency",
// //   currency: "USD",
// //   maximumFractionDigits: 0,
// // });

// // const EmployeeManagement = () => {
// //   const dispatch = useDispatch();
// //   const employees = useSelector((state) => state.employees.employees);

// //   const [searchTerm, setSearchTerm] = useState("");
// //   const [departmentFilter, setDepartmentFilter] = useState("All");
// //   const [statusFilter, setStatusFilter] = useState("All");
// //   const [sortConfig, setSortConfig] = useState({
// //     key: "name",
// //     direction: "asc",
// //   });
// //   const [visibleCount, setVisibleCount] = useState(employeeBatchSize);
// //   const [modalMode, setModalMode] = useState(null);
// //   const [formData, setFormData] = useState(blankForm);
// //   const [errors, setErrors] = useState({});
// //   const loadMoreRef = useRef(null);

// //   const filteredEmployees = useMemo(() => {
// //     const normalizedSearch = searchTerm.trim().toLowerCase();

// //     return employees
// //       .filter((employee) => {
// //         const matchesSearch = [
// //           employee.name,
// //           employee.email,
// //           employee.department,
// //           employee.role,
// //         ]
// //           .join(" ")
// //           .toLowerCase()
// //           .includes(normalizedSearch);
// //         const matchesDepartment =
// //           departmentFilter === "All" ||
// //           employee.department === departmentFilter;
// //         const matchesStatus =
// //           statusFilter === "All" || employee.status === statusFilter;

// //         return matchesSearch && matchesDepartment && matchesStatus;
// //       })
// //       .sort((a, b) => {
// //         const aValue = a[sortConfig.key];
// //         const bValue = b[sortConfig.key];

// //         if (sortConfig.key === "salary") {
// //           return sortConfig.direction === "asc"
// //             ? aValue - bValue
// //             : bValue - aValue;
// //         }

// //         return sortConfig.direction === "asc"
// //           ? String(aValue).localeCompare(String(bValue))
// //           : String(bValue).localeCompare(String(aValue));
// //       });
// //   }, [departmentFilter, employees, searchTerm, sortConfig, statusFilter]);

// //   const visibleEmployees = filteredEmployees.slice(0, visibleCount);
// //   const hasMoreEmployees = visibleEmployees.length < filteredEmployees.length;

// //   useEffect(() => {
// //     setVisibleCount(employeeBatchSize);
// //   }, [departmentFilter, searchTerm, sortConfig, statusFilter]);

// //   useEffect(() => {
// //     const loadMoreElement = loadMoreRef.current;

// //     if (!loadMoreElement || !hasMoreEmployees) {
// //       return undefined;
// //     }

// //     const observer = new IntersectionObserver(
// //       (entries) => {
// //         if (entries[0].isIntersecting) {
// //           setVisibleCount((current) =>
// //             Math.min(current + employeeBatchSize, filteredEmployees.length),
// //           );
// //         }
// //       },
// //       {
// //         rootMargin: "160px",
// //       },
// //     );

// //     observer.observe(loadMoreElement);

// //     return () => {
// //       observer.disconnect();
// //     };
// //   }, [filteredEmployees.length, hasMoreEmployees]);

// //   const openCreateModal = () => {
// //     setFormData(blankForm);
// //     setErrors({});
// //     setModalMode("create");
// //   };

// //   const openEditModal = (employee) => {
// //     setFormData(employee);
// //     setErrors({});
// //     setModalMode("edit");
// //   };

// //   const closeModal = () => {
// //     setModalMode(null);
// //     setErrors({});
// //   };

// //   const handleSearch = (event) => {
// //     setSearchTerm(event.target.value);
// //   };

// //   const handleFilter = (setter) => (event) => {
// //     setter(event.target.value);
// //   };

// //   const handleSort = (key) => {
// //     setSortConfig((current) => ({
// //       key,
// //       direction:
// //         current.key === key && current.direction === "asc" ? "desc" : "asc",
// //     }));
// //   };

// //   const handleFieldChange = (event) => {
// //     const { name, value } = event.target;

// //     setFormData((current) => ({
// //       ...current,
// //       [name]: value,
// //     }));

// //     if (errors[name]) {
// //       setErrors((current) => ({
// //         ...current,
// //         [name]: "",
// //       }));
// //     }
// //   };

// //   const validateForm = () => {
// //     const nextErrors = {};

// //     if (!formData.name.trim()) {
// //       nextErrors.name = "Name is required.";
// //     }

// //     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
// //       nextErrors.email = "Enter a valid email.";
// //     }

// //     if (!formData.department) {
// //       nextErrors.department = "Choose a department.";
// //     }

// //     if (!formData.role.trim()) {
// //       nextErrors.role = "Role is required.";
// //     }

// //     if (!formData.salary || Number(formData.salary) <= 0) {
// //       nextErrors.salary = "Salary must be greater than zero.";
// //     }

// //     if (!formData.joined) {
// //       nextErrors.joined = "Join date is required.";
// //     }

// //     setErrors(nextErrors);
// //     return Object.keys(nextErrors).length === 0;
// //   };

// //   const handleSubmit = (event) => {
// //     event.preventDefault();

// //     if (!validateForm()) {
// //       return;
// //     }

// //     if (modalMode === "edit") {
// //       dispatch(updateEmployee(formData));
// //     } else {
// //       dispatch(addEmployee(formData));
// //     }

// //     closeModal();
// //   };

// //   const handleDelete = (id) => {
// //     dispatch(deleteEmployee(id));
// //   };

// //   return (
// //     <section className="employee-management">
// //       <div className="employee-heading">
// //         <div>
// //           <p className="eyebrow">Task 5</p>
// //           <h1>Employee Management</h1>
// //         </div>
// //         <button className="primary-action" type="button" onClick={openCreateModal}>
// //           <FaPlus />
// //           Add Employee
// //         </button>
// //       </div>

// //       <div className="employee-stats" aria-label="Employee summary">
// //         <div>
// //           <span>Total</span>
// //           <strong>{employees.length}</strong>
// //         </div>
// //         <div>
// //           <span>Active</span>
// //           <strong>
// //             {employees.filter((employee) => employee.status === "Active").length}
// //           </strong>
// //         </div>
// //         <div>
// //           <span>Departments</span>
// //           <strong>
// //             {new Set(employees.map((employee) => employee.department)).size}
// //           </strong>
// //         </div>
// //       </div>

// //       <div className="employee-toolbar">
// //         <label className="employee-search">
// //           <FaSearch />
// //           <input
// //             type="search"
// //             value={searchTerm}
// //             onChange={handleSearch}
// //             placeholder="Search employees"
// //           />
// //         </label>

// //         <select
// //           value={departmentFilter}
// //           onChange={handleFilter(setDepartmentFilter)}
// //           aria-label="Filter by department"
// //         >
// //           <option value="All">All departments</option>
// //           {departments.map((department) => (
// //             <option key={department} value={department}>
// //               {department}
// //             </option>
// //           ))}
// //         </select>

// //         <select
// //           value={statusFilter}
// //           onChange={handleFilter(setStatusFilter)}
// //           aria-label="Filter by status"
// //         >
// //           <option value="All">All statuses</option>
// //           {statuses.map((status) => (
// //             <option key={status} value={status}>
// //               {status}
// //             </option>
// //           ))}
// //         </select>
// //       </div>

// //       <div className="employee-table-wrap">
// //         <table className="employee-table">
// //           <thead>
// //             <tr>
// //               {[
// //                 ["name", "Employee"],
// //                 ["department", "Department"],
// //                 ["role", "Role"],
// //                 ["status", "Status"],
// //                 ["salary", "Salary"],
// //                 ["joined", "Joined"],
// //               ].map(([key, label]) => (
// //                 <th key={key}>
// //                   <button type="button" onClick={() => handleSort(key)}>
// //                     {label}
// //                     <FaSort />
// //                   </button>
// //                 </th>
// //               ))}
// //               <th>Actions</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {visibleEmployees.map((employee) => (
// //               <tr key={employee.id}>
// //                 <td>
// //                   <strong>{employee.name}</strong>
// //                   <span>{employee.email}</span>
// //                 </td>
// //                 <td>{employee.department}</td>
// //                 <td>{employee.role}</td>
// //                 <td>
// //                   <span
// //                     className={`status-pill ${employee.status
// //                       .toLowerCase()
// //                       .replace(" ", "-")}`}
// //                   >
// //                     {employee.status}
// //                   </span>
// //                 </td>
// //                 <td>{currencyFormatter.format(employee.salary)}</td>
// //                 <td>{employee.joined}</td>
// //                 <td>
// //                   <div className="row-actions">
// //                     <button
// //                       type="button"
// //                       className="icon-action"
// //                       onClick={() => openEditModal(employee)}
// //                       aria-label={`Edit ${employee.name}`}
// //                     >
// //                       <FaEdit />
// //                     </button>
// //                     <button
// //                       type="button"
// //                       className="icon-action danger"
// //                       onClick={() => handleDelete(employee.id)}
// //                       aria-label={`Delete ${employee.name}`}
// //                     >
// //                       <FaTrash />
// //                     </button>
// //                   </div>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>

// //         {visibleEmployees.length === 0 && (
// //           <div className="empty-state">No employees match your filters.</div>
// //         )}
// //       </div>

// //       <div className="infinite-scroll-status">
// //         <span>
// //           Showing {visibleEmployees.length} of {filteredEmployees.length}
// //         </span>

// //         {hasMoreEmployees && <strong>Loading more as you scroll</strong>}
// //       </div>

// //       {hasMoreEmployees && (
// //         <div
// //           ref={loadMoreRef}
// //           className="employee-scroll-sentinel"
// //           aria-hidden="true"
// //         />
// //       )}

// //       {modalMode && (
// //         <div className="modal-backdrop" role="presentation">
// //           <form className="employee-modal" onSubmit={handleSubmit}>
// //             <div className="modal-header">
// //               <h2>{modalMode === "edit" ? "Edit Employee" : "Add Employee"}</h2>
// //               <button
// //                 className="icon-action"
// //                 type="button"
// //                 onClick={closeModal}
// //                 aria-label="Close form"
// //               >
// //                 <FaTimes />
// //               </button>
// //             </div>

// //             <div className="form-grid">
// //               <label>
// //                 Name
// //                 <input
// //                   name="name"
// //                   value={formData.name}
// //                   onChange={handleFieldChange}
// //                 />
// //                 {errors.name && <span className="field-error">{errors.name}</span>}
// //               </label>

// //               <label>
// //                 Email
// //                 <input
// //                   name="email"
// //                   type="email"
// //                   value={formData.email}
// //                   onChange={handleFieldChange}
// //                 />
// //                 {errors.email && (
// //                   <span className="field-error">{errors.email}</span>
// //                 )}
// //               </label>

// //               <label>
// //                 Department
// //                 <select
// //                   name="department"
// //                   value={formData.department}
// //                   onChange={handleFieldChange}
// //                 >
// //                   <option value="">Select department</option>
// //                   {departments.map((department) => (
// //                     <option key={department} value={department}>
// //                       {department}
// //                     </option>
// //                   ))}
// //                 </select>
// //                 {errors.department && (
// //                   <span className="field-error">{errors.department}</span>
// //                 )}
// //               </label>

// //               <label>
// //                 Status
// //                 <select
// //                   name="status"
// //                   value={formData.status}
// //                   onChange={handleFieldChange}
// //                 >
// //                   {statuses.map((status) => (
// //                     <option key={status} value={status}>
// //                       {status}
// //                     </option>
// //                   ))}
// //                 </select>
// //               </label>

// //               <label>
// //                 Role
// //                 <input
// //                   name="role"
// //                   value={formData.role}
// //                   onChange={handleFieldChange}
// //                 />
// //                 {errors.role && <span className="field-error">{errors.role}</span>}
// //               </label>

// //               <label>
// //                 Salary
// //                 <input
// //                   name="salary"
// //                   type="number"
// //                   min="1"
// //                   value={formData.salary}
// //                   onChange={handleFieldChange}
// //                 />
// //                 {errors.salary && (
// //                   <span className="field-error">{errors.salary}</span>
// //                 )}
// //               </label>

// //               <label>
// //                 Joined
// //                 <input
// //                   name="joined"
// //                   type="date"
// //                   value={formData.joined}
// //                   onChange={handleFieldChange}
// //                 />
// //                 {errors.joined && (
// //                   <span className="field-error">{errors.joined}</span>
// //                 )}
// //               </label>
// //             </div>

// //             <div className="modal-actions">
// //               <button type="button" className="secondary-action" onClick={closeModal}>
// //                 Cancel
// //               </button>
// //               <button type="submit" className="primary-action">
// //                 {modalMode === "edit" ? "Save Changes" : "Create Employee"}
// //               </button>
// //             </div>
// //           </form>
// //         </div>
// //       )}
// //     </section>
// //   );
// // };

// // export default EmployeeManagement;


import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  
  FaEdit,
  FaPlus,
  FaSearch,
  FaSort,
  FaTrash,
  FaTimes,
} from "react-icons/fa";
import {
  addEmployee,
  deleteEmployee,
  updateEmployee,
} from "../../store/employeesSlice";
import "./EmployeeManagement.css";

const blankForm = {
  name: "",
  email: "",
  department: "",
  role: "",
  status: "Active",
  salary: "",
  joined: "",
};

const departments = [
  "Engineering",
  "Product",
  "Design",
  "Human Resources",
  "Finance",
  "Sales",
  "Marketing",
];

const statuses = ["Active", "On Leave", "Inactive"];

const ROW_HEIGHT = 64;
const VIEWPORT_HEIGHT = 560;
const OVERSCAN = 6;

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const EmployeeManagement = () => {
  const dispatch = useDispatch();
  const employees = useSelector((state) => state.employees.employees);

  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortConfig, setSortConfig] = useState({
    key: "name",
    direction: "asc",
  });
  const [modalMode, setModalMode] = useState(null);
  const [formData, setFormData] = useState(blankForm);
  const [errors, setErrors] = useState({});

  // Virtualization state
  const viewportRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);
  const rafRef = useRef(null);

  const filteredEmployees = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return employees
      .filter((employee) => {
        const matchesSearch = [
          employee.name,
          employee.email,
          employee.department,
          employee.role,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearch);
        const matchesDepartment =
          departmentFilter === "All" ||
          employee.department === departmentFilter;
        const matchesStatus =
          statusFilter === "All" || employee.status === statusFilter;

        return matchesSearch && matchesDepartment && matchesStatus;
      })
      .sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (sortConfig.key === "salary") {
          return sortConfig.direction === "asc"
            ? aValue - bValue
            : bValue - aValue;
        }

        return sortConfig.direction === "asc"
          ? String(aValue).localeCompare(String(bValue))
          : String(bValue).localeCompare(String(aValue));
      });
  }, [departmentFilter, employees, searchTerm, sortConfig, statusFilter]);

  const totalRows = filteredEmployees.length;

  const visibleRowCount = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT);
  const startIndex = Math.max(
    0,
    Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN,
  );
  const endIndex = Math.min(
    totalRows,
    startIndex + visibleRowCount + OVERSCAN * 2,
  );

  const visibleEmployees = useMemo(
    () => filteredEmployees.slice(startIndex, endIndex),
    [filteredEmployees, startIndex, endIndex],
  );

  const topSpacerHeight = startIndex * ROW_HEIGHT;
  const bottomSpacerHeight = Math.max(0, (totalRows - endIndex) * ROW_HEIGHT);

  const handleScroll = useCallback((event) => {
    const nextScrollTop = event.currentTarget.scrollTop;
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      setScrollTop(nextScrollTop);
      rafRef.current = null;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);


  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTop = 0;
    }
    setScrollTop(0);
  }, [departmentFilter, searchTerm, sortConfig, statusFilter]);

  const openCreateModal = () => {
    setFormData(blankForm);
    setErrors({});
    setModalMode("create");
  };

  const openEditModal = (employee) => {
    setFormData(employee);
    setErrors({});
    setModalMode("edit");
  };

  const closeModal = () => {
    setModalMode(null);
    setErrors({});
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleFilter = (setter) => (event) => {
    setter(event.target.value);
  };

  const handleSort = (key) => {
    setSortConfig((current) => ({
      key,
      direction:
        current.key === key && current.direction === "asc" ? "desc" : "asc",
    }));
  };

  const handleFieldChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((current) => ({
        ...current,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Name is required.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Enter a valid email.";
    }

    if (!formData.department) {
      nextErrors.department = "Choose a department.";
    }

    if (!formData.role.trim()) {
      nextErrors.role = "Role is required.";
    }

    if (!formData.salary || Number(formData.salary) <= 0) {
      nextErrors.salary = "Salary must be greater than zero.";
    }

    if (!formData.joined) {
      nextErrors.joined = "Join date is required.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (modalMode === "edit") {
      dispatch(updateEmployee(formData));
    } else {
      dispatch(addEmployee(formData));
    }

    closeModal();
  };

  const handleDelete = (id) => {
    dispatch(deleteEmployee(id));
  };

  return (
    <section className="employee-management">
      <div className="employee-heading">
        <div>
          <p className="eyebrow">Task 5</p>
          <h1>Employee Management</h1>
        </div>
        <button className="primary-action" type="button" onClick={openCreateModal}>
          <FaPlus />
          Add Employee
        </button>
      </div>

      <div className="employee-stats" aria-label="Employee summary">
        <div>
          <span>Total</span>
          <strong>{employees.length}</strong>
        </div>
        <div>
          <span>Active</span>
          <strong>
            {employees.filter((employee) => employee.status === "Active").length}
          </strong>
        </div>
        <div>
          <span>Departments</span>
          <strong>
            {new Set(employees.map((employee) => employee.department)).size}
          </strong>
        </div>
      </div>

      <div className="employee-toolbar">
        <label className="employee-search">
          <FaSearch />
          <input
            type="search"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Search employees"
          />
        </label>

        <select
          value={departmentFilter}
          onChange={handleFilter(setDepartmentFilter)}
          aria-label="Filter by department"
        >
          <option value="All">All departments</option>
          {departments.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={handleFilter(setStatusFilter)}
          aria-label="Filter by status"
        >
          <option value="All">All statuses</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div
        className="employee-table-wrap virtualized"
        ref={viewportRef}
        onScroll={handleScroll}
        style={{ height: VIEWPORT_HEIGHT, overflowY: "auto", position: "relative" }}
      >
        <table className="employee-table" style={{ tableLayout: "fixed", width: "100%" }}>
          <thead style={{ position: "sticky", top: 0, zIndex: 2, background: "var(--table-bg, #fff)" }}>
            <tr>
              {[
                ["name", "Employee"],
                ["department", "Department"],
                ["role", "Role"],
                ["status", "Status"],
                ["salary", "Salary"],
                ["joined", "Joined"],
              ].map(([key, label]) => (
                <th key={key}>
                  <button type="button" onClick={() => handleSort(key)}>
                    {label}
                    <FaSort />
                  </button>
                </th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>

            {topSpacerHeight > 0 && (
              <tr aria-hidden="true" style={{ height: topSpacerHeight }}>
                <td colSpan={7} style={{ padding: 0, border: "none" }} />
              </tr>
            )}

            {visibleEmployees.map((employee) => (
              <tr key={employee.id} style={{ height: ROW_HEIGHT }}>
                <td>
                  <strong>{employee.name}</strong>
                  <span>{employee.email}</span>
                </td>
                <td>{employee.department}</td>
                <td>{employee.role}</td>
                <td>
                  <span
                    className={`status-pill ${employee.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {employee.status}
                  </span>
                </td>
                <td>{currencyFormatter.format(employee.salary)}</td>
                <td>{employee.joined}</td>
                <td>
                  <div className="row-actions">
                    <button
                      type="button"
                      className="icon-action"
                      onClick={() => openEditModal(employee)}
                      aria-label={`Edit ${employee.name}`}
                    >
                      <FaEdit />
                    </button>
                    <button
                      type="button"
                      className="icon-action danger"
                      onClick={() => handleDelete(employee.id)}
                      aria-label={`Delete ${employee.name}`}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {/* Bottom spacer preserves the remaining scroll height. */}
            {bottomSpacerHeight > 0 && (
              <tr aria-hidden="true" style={{ height: bottomSpacerHeight }}>
                <td colSpan={7} style={{ padding: 0, border: "none" }} />
              </tr>
            )}
          </tbody>
        </table>

        {totalRows === 0 && (
          <div className="empty-state">No employees match your filters.</div>
        )}
      </div>
{/* 
      <div className="infinite-scroll-status">
        <span>
          Rendering rows {totalRows === 0 ? 0 : startIndex + 1}–{endIndex} of{" "}
          {totalRows} (virtualized — only visible rows are in the DOM)
        </span>
      </div> */}

      {modalMode && (
        <div className="modal-backdrop" role="presentation">
          <form className="employee-modal" onSubmit={handleSubmit}>
            <div className="modal-header">
              <h2>{modalMode === "edit" ? "Edit Employee" : "Add Employee"}</h2>
              <button
                className="icon-action"
                type="button"
                onClick={closeModal}
                aria-label="Close form"
              > 
                <FaTimes />
              </button>
            </div>

            <div className="form-grid">
              <label>
                Name
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleFieldChange}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </label>

              <label>
                Email
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleFieldChange}
                />
                {errors.email && (
                  <span className="field-error">{errors.email}</span>
                )}
              </label>

              <label>
                Department
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleFieldChange}
                >
                  <option value="">Select department</option>
                  {departments.map((department) => (
                    <option key={department} value={department}>
                      {department}
                    </option>
                  ))}
                </select>
                {errors.department && (
                  <span className="field-error">{errors.department}</span>
                )}
              </label>

              <label>
                Status
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleFieldChange}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Role
                <input
                  name="role"
                  value={formData.role}
                  onChange={handleFieldChange}
                />
                {errors.role && <span className="field-error">{errors.role}</span>}
              </label>

              <label>
                Salary
                <input
                  name="salary"
                  type="number"
                  min="1"
                  value={formData.salary}
                  onChange={handleFieldChange}
                />
                {errors.salary && (
                  <span className="field-error">{errors.salary}</span>
                )}
              </label>

              <label>
                Joined
                <input
                  name="joined"
                  type="date"
                  value={formData.joined}
                  onChange={handleFieldChange}
                />
                {errors.joined && (
                  <span className="field-error">{errors.joined}</span>
                )}
              </label>
            </div>

            <div className="modal-actions">
              <button type="button" className="secondary-action" onClick={closeModal}>
                Cancel
              </button>
              <button type="submit" className="primary-action">
                {modalMode === "edit" ? "Save Changes" : "Create Employee"}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};

export default EmployeeManagement;
