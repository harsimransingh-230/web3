// import { useCallback, useMemo, useRef, useState } from "react";
// import { List } from "react-window";
// import { useInfiniteLoader } from "react-window-infinite-loader";
// import {
//   FaDatabase,
//   FaLayerGroup,
//   FaListOl,
//   FaSyncAlt,
//   FaTable,
// } from "react-icons/fa";
// import "./InfiniteScrollTable.css";

// const PAGE_SIZE = 10;
// const ROW_HEIGHT = 56;
// const TABLE_HEIGHT = 560;
// const DATASET_SIZES = [1000, 50000];

// const departments = [
//   "Engineering",
//   "Design",
//   "Finance",
//   "Operations",
//   "Security",
//   "Support",
//   "Growth",
// ];

// const statuses = ["Active", "Review", "Pending", "Paused"];

// const makeRecord = (index) => {
//   const id = index + 1;
//   const paddedId = String(id).padStart(5, "0");
//   const department = departments[index % departments.length];
//   const status = statuses[index % statuses.length];
//   const score = 52 + ((index * 17) % 48);

//   return {
//     id,
//     employee: `Employee ${paddedId}`,
//     email: `employee.${paddedId}@company.io`,
//     department,
//     status,
//     score,
//     value: `$${(1250 + ((index * 73) % 18500)).toLocaleString("en-US")}`,
//   };
// };

// const TableRow = ({ index, style, loadedCount }) => {
//   const isLoaded = index < loadedCount;
//   const record = isLoaded ? makeRecord(index) : null;

//   return (
//     <div className="virtual-row" style={style} role="row">
//       {isLoaded ? (
//         <>
//           <div className="cell cell-id" role="cell">
//             #{record.id.toLocaleString("en-US")}
//           </div>
//           <div className="cell cell-person" role="cell">
//             <strong>{record.employee}</strong>
//             <span>{record.email}</span>
//           </div>
//           <div className="cell" role="cell">
//             {record.department}
//           </div>
//           <div className="cell" role="cell">
//             <span className={`status status-${record.status.toLowerCase()}`}>
//               {record.status}
//             </span>
//           </div>
//           <div className="cell cell-score" role="cell">
//             {record.score}
//           </div>
//           <div className="cell cell-value" role="cell">
//             {record.value}
//           </div>
//         </>
//       ) : (
//         <div className="loading-row" role="cell" aria-label="Loading row">
//           <span />
//           <span />
//           <span />
//           <span />
//         </div>
//       )}
//     </div>
//   );
// };

// const InfiniteScrollTable = () => {
//   const [totalRows, setTotalRows] = useState(1000);
//   const [loadedCount, setLoadedCount] = useState(PAGE_SIZE);
//   const loadingPromiseRef = useRef(null);

//   const totalPages = Math.ceil(totalRows / PAGE_SIZE);
//   const loadedPages = Math.ceil(loadedCount / PAGE_SIZE);
//   const renderedRows = Math.min(
//     Math.ceil(TABLE_HEIGHT / ROW_HEIGHT) + 8,
//     loadedCount,
//   );

//   const isRowLoaded = useCallback(
//     (index) => index < loadedCount,
//     [loadedCount],
//   );

//   const loadMoreRows = useCallback(
//     () => {
//       if (loadingPromiseRef.current) {
//         return loadingPromiseRef.current;
//       }

//       loadingPromiseRef.current = new Promise((resolve) => {
//         window.setTimeout(() => {
//           setLoadedCount((currentCount) =>
//             Math.min(totalRows, currentCount + PAGE_SIZE),
//           );
//           loadingPromiseRef.current = null;
//           resolve();
//         }, 140);
//       });

//       return loadingPromiseRef.current;
//     },
//     [totalRows],
//   );

//   const onRowsRendered = useInfiniteLoader({
//     isRowLoaded,
//     loadMoreRows,
//     minimumBatchSize: PAGE_SIZE,
//     rowCount: totalRows,
//     threshold: 5,
//   });

//   const rowProps = useMemo(() => ({ loadedCount }), [loadedCount]);

//   const rowKey = useCallback((index) => `record-${index}`, []);

//   const handleDatasetChange = (size) => {
//     setTotalRows(size);
//     setLoadedCount(PAGE_SIZE);
//   };

//   const handleReset = () => {
//     setLoadedCount(PAGE_SIZE);
//   };

//   return (
//     <section className="infinite-page">
//       <div className="page-heading">
//         <div>
//           <span className="task-label">Task 6</span>
//           <h1>Infinite Scroll</h1>
//           <p>
//             Virtualized table with 10-row infinite loading batches and a
//             50,000-row dataset mode.
//           </p>
//         </div>

//         <div className="dataset-toggle" aria-label="Dataset size">
//           {DATASET_SIZES.map((size) => (
//             <button
//               key={size}
//               type="button"
//               className={totalRows === size ? "active" : ""}
//               onClick={() => handleDatasetChange(size)}
//             >
//               {size.toLocaleString("en-US")}
//             </button>
//           ))}
//         </div>
//       </div>

//       <div className="stats-grid">
//         <div className="stat-tile">
//           <FaDatabase />
//           <span>Total Rows</span>
//           <strong>{totalRows.toLocaleString("en-US")}</strong>
//         </div>
//         <div className="stat-tile">
//           <FaListOl />
//           <span>Batch Size</span>
//           <strong>{PAGE_SIZE}</strong>
//         </div>
//         <div className="stat-tile">
//           <FaLayerGroup />
//           <span>Loaded Pages</span>
//           <strong>
//             {loadedPages.toLocaleString("en-US")} /{" "}
//             {totalPages.toLocaleString("en-US")}
//           </strong>
//         </div>
//         <div className="stat-tile">
//           <FaTable />
//           <span>Mounted Rows</span>
//           <strong>~{renderedRows}</strong>
//         </div>
//       </div>

//       <div className="table-shell">
//         <div className="table-toolbar">
//           <div>
//             <strong>
//               Showing {loadedCount.toLocaleString("en-US")} loaded records
//             </strong>
//             <span>
//               Scroll the table to request the next 10-record page.
//             </span>
//           </div>
//           <button type="button" className="reset-btn" onClick={handleReset}>
//             <FaSyncAlt />
//             Reset
//           </button>
//         </div>

//         <div className="table-header" role="row">
//           <div className="cell cell-id" role="columnheader">
//             ID
//           </div>
//           <div className="cell cell-person" role="columnheader">
//             Employee
//           </div>
//           <div className="cell" role="columnheader">
//             Department
//           </div>
//           <div className="cell" role="columnheader">
//             Status
//           </div>
//           <div className="cell cell-score" role="columnheader">
//             Score
//           </div>
//           <div className="cell cell-value" role="columnheader">
//             Value
//           </div>
//         </div>

//         <List
//           className="virtual-table"
//           defaultHeight={TABLE_HEIGHT}
//           onRowsRendered={onRowsRendered}
//           overscanCount={6}
//           rowComponent={TableRow}
//           rowCount={totalRows}
//           rowHeight={ROW_HEIGHT}
//           rowKey={rowKey}
//           rowProps={rowProps}
//           style={{ height: TABLE_HEIGHT }}
//         />
//       </div>
//     </section>
//   );
// };

// export default InfiniteScrollTable;


import { useCallback, useMemo, useRef, useState } from "react";
import { List } from "react-window";
import { useInfiniteLoader } from "react-window-infinite-loader";
import {
  FaDatabase,
  FaLayerGroup,
  FaListOl,
  FaSyncAlt,
  FaTable,
} from "react-icons/fa";
import "./InfiniteScrollTable.css";

// page size for infinite loader - keep this and ROW_HEIGHT in sync with the CSS
const PAGE_SIZE = 10;
const ROW_HEIGHT = 56;
const TABLE_HEIGHT = 560;
// const DATASET_SIZES = [1000, 50000]; // small + "stress test" mode

const DATASET_SIZES = [1000];

const DEPARTMENTS = [
  "Engineering",
  "Design",
  "Finance",
  "Operations",
  "Security",
  "Support",
  "Growth",
];

const STATUSES = ["Active", "Review", "Pending", "Paused"];

// fake data generator - deterministic so rows don't jump around on re-render
function makeRecord(index) {
  const id = index + 1;
  const paddedId = String(id).padStart(5, "0");

  return {
    id,
    employee: `Employee ${paddedId}`,
    email: `employee.${paddedId}@company.io`,
    department: DEPARTMENTS[index % DEPARTMENTS.length],
    status: STATUSES[index % STATUSES.length],
    score: 52 + ((index * 17) % 48),
    value: `$${(1250 + ((index * 73) % 18500)).toLocaleString("en-US")}`,
  };
}

function TableRow({ index, style, loadedCount }) {
  const isLoaded = index < loadedCount;

  // not loaded yet -> show a skeleton row instead of blank space
  if (!isLoaded) {
    return (
      <div className="virtual-row" style={style} role="row">
        <div className="loading-row" role="cell" aria-label="Loading row">
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    );
  }

  const record = makeRecord(index);

  return (
    <div className="virtual-row" style={style} role="row">
      <div className="cell cell-id" role="cell">
        #{record.id.toLocaleString("en-US")}
      </div>
      <div className="cell cell-person" role="cell">
        <strong>{record.employee}</strong>
        <span>{record.email}</span>
      </div>
      <div className="cell" role="cell">
        {record.department}
      </div>
      <div className="cell" role="cell">
        <span className={`status status-${record.status.toLowerCase()}`}>
          {record.status}
        </span>
      </div>
      <div className="cell cell-score" role="cell">
        {record.score}
      </div>
      <div className="cell cell-value" role="cell">
        {record.value}
      </div>
    </div>
  );
}

export default function InfiniteScrollTable() {
  const [totalRows, setTotalRows] = useState(1000);
  const [loadedCount, setLoadedCount] = useState(PAGE_SIZE);

  // dedupes concurrent load requests from the infinite loader
  const loadingPromiseRef = useRef(null);

  const totalPages = Math.ceil(totalRows / PAGE_SIZE);
  const loadedPages = Math.ceil(loadedCount / PAGE_SIZE);

  // rough estimate of how many rows are actually mounted at once, just for the stat tile
  const renderedRows = Math.min(
    Math.ceil(TABLE_HEIGHT / ROW_HEIGHT) + 8,
    loadedCount,
  );

  const isRowLoaded = useCallback(
    (index) => index < loadedCount,
    [loadedCount],
  );

  const loadMoreRows = useCallback(() => {
    // already fetching a page? just hand back the same promise
    if (loadingPromiseRef.current) return loadingPromiseRef.current;

    loadingPromiseRef.current = new Promise((resolve) => {
      // fake network delay - swap this out for a real API call later
      window.setTimeout(() => {
        setLoadedCount((count) => Math.min(totalRows, count + PAGE_SIZE));
        loadingPromiseRef.current = null;
        resolve();
      }, 140);
    });

    return loadingPromiseRef.current;
  }, [totalRows]);

  const onRowsRendered = useInfiniteLoader({
    isRowLoaded,
    loadMoreRows,
    minimumBatchSize: PAGE_SIZE,
    rowCount: totalRows,
    threshold: 5,
  });

  const rowProps = useMemo(() => ({ loadedCount }), [loadedCount]);
  const rowKey = useCallback((index) => `record-${index}`, []);

  function handleDatasetChange(size) {
    setTotalRows(size);
    setLoadedCount(PAGE_SIZE);
  }

  function handleReset() {
    setLoadedCount(PAGE_SIZE);
  }

  return (
    <section className="infinite-page">
      <div className="page-heading">
        <div>
          <span className="task-label">Task 6</span>
          <h1>Infinite Scroll</h1>
          <p>
            Virtualized table with 10-row infinite loading batches and a
            50,000-row dataset mode.
          </p>
        </div>

        <div className="dataset-toggle" aria-label="Dataset size">
          {DATASET_SIZES.map((size) => (
            <button
              key={size}
              type="button"
              className={totalRows === size ? "active" : ""}
              onClick={() => handleDatasetChange(size)}
            >
              {size.toLocaleString("en-US")}
            </button>
          ))}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-tile">
          <FaDatabase />
          <span>Total Rows</span>
          <strong>{totalRows.toLocaleString("en-US")}</strong>
        </div>
        <div className="stat-tile">
          <FaListOl />
          <span>Batch Size</span>
          <strong>{PAGE_SIZE}</strong>
        </div>
        <div className="stat-tile">
          <FaLayerGroup />
          <span>Loaded Pages</span>
          <strong>
            {loadedPages.toLocaleString("en-US")} / {totalPages.toLocaleString("en-US")}
          </strong>
        </div>
        <div className="stat-tile">
          <FaTable />
          <span>Mounted Rows</span>
          <strong>~{renderedRows}</strong>
        </div>
      </div>

      <div className="table-shell">
        <div className="table-toolbar">
          <div>
            <strong>Showing {loadedCount.toLocaleString("en-US")} loaded records</strong>
            <span>Scroll the table to request the next 10-record page.</span>
          </div>
          <button type="button" className="reset-btn" onClick={handleReset}>
            <FaSyncAlt />
            Reset
          </button>
        </div>

        <div className="table-header" role="row">
          <div className="cell cell-id" role="columnheader">ID</div>
          <div className="cell cell-person" role="columnheader">Employee</div>
          <div className="cell" role="columnheader">Department</div>
          <div className="cell" role="columnheader">Status</div>
          <div className="cell cell-score" role="columnheader">Score</div>
          <div className="cell cell-value" role="columnheader">Value</div>
        </div>

        <List
          className="virtual-table"
          defaultHeight={TABLE_HEIGHT}
          onRowsRendered={onRowsRendered}
          overscanCount={6}
          rowComponent={TableRow}
          rowCount={totalRows}
          rowHeight={ROW_HEIGHT}
          rowKey={rowKey}
          rowProps={rowProps}
          style={{ height: TABLE_HEIGHT }}
        />
      </div>
    </section>
  );
}