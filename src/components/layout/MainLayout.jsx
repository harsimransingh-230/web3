import Sidebar from "./Sidebar";
import Header from "./Header";

const MainLayout = ({ children, activePage, onSelectPage }) => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar active={activePage} onSelect={onSelectPage} />

      <div style={{ flex: 1, background: "#f5f7fb" }}>
        <Header />

        <main style={{ padding: "25px" }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;

