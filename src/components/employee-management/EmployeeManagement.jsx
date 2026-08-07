import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  FaChevronLeft,
  FaChevronRight,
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
const pageSizeOptions = [5, 8, 10];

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
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [modalMode, setModalMode] = useState(null);
  const [formData, setFormData] = useState(blankForm);
  const [errors, setErrors] = useState({});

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

  const totalPages = Math.max(1, Math.ceil(filteredEmployees.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginatedEmployees = filteredEmployees.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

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

  const resetPage = () => {
    setPage(1);
  };

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    resetPage();
  };

  const handleFilter = (setter) => (event) => {
    setter(event.target.value);
    resetPage();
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

      <div className="employee-table-wrap">
        <table className="employee-table">
          <thead>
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
            {paginatedEmployees.map((employee) => (
              <tr key={employee.id}>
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
          </tbody>
        </table>

        {paginatedEmployees.length === 0 && (
          <div className="empty-state">No employees match your filters.</div>
        )}
      </div>

      <div className="pagination-bar">
        <span>
          Showing {paginatedEmployees.length} of {filteredEmployees.length}
        </span>

        <div className="pagination-controls">
          <select
            value={pageSize}
            onChange={(event) => {
              setPageSize(Number(event.target.value));
              resetPage();
            }}
            aria-label="Rows per page"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size} rows
              </option>
            ))}
          </select>

          <button
            type="button"
            className="icon-action"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            <FaChevronLeft />
          </button>
          <strong>
            {currentPage} / {totalPages}
          </strong>
          <button
            type="button"
            className="icon-action"
            onClick={() =>
              setPage((current) => Math.min(totalPages, current + 1))
            }
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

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
