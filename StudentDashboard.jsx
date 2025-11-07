import React from "react";
import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const navigate = useNavigate();

  React.useEffect(() => {
    // Inject FontAwesome CDN for icons (once)
    if (!document.getElementById("fa-cdn")) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css";
      link.id = "fa-cdn";
      document.head.appendChild(link);
    }
    // Ensure full screen height on html and body
    document.documentElement.style.height = "100%";
    document.body.style.height = "100%";
    document.body.style.margin = "0";
    document.body.style.minHeight = "100vh";
    document.body.style.fontFamily = "Poppins, sans-serif";
    document.body.style.backgroundColor = "#f6f7f9";

    return () => {
      document.documentElement.style.height = "";
      document.body.style.height = "";
      document.body.style.margin = "";
      document.body.style.minHeight = "";
      document.body.style.fontFamily = "";
      document.body.style.backgroundColor = "";
    };
  }, []);

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}><span style={{ color: "#ffc72c" }}>Student Panel</span></div>
        <SidebarItem icon="fa-home" label="Dashboard" onClick={() => navigate("/student-dashboard")} />
        <SidebarItem icon="fa-users" label="My Group" onClick={() => navigate("/student-group")} />
        <SidebarItem icon="fa-folder" label="My Projects" onClick={() => navigate("/student-projects")} />


        <SidebarItem icon="fa-flag" label="Milestones" onClick={() => navigate("/student-milestones")} />
        <SidebarItem icon="fa-file-alt" label="Progress Report" onClick={() => navigate("/student-report")} />
        <SidebarItem icon="fa-folder-open" label="Resources" onClick={() => navigate("/student-resources")} />
        <SidebarItem icon="fa-cog" label="Settings" onClick={() => navigate("/student-settings")} />
        <SidebarItem icon="fa-sign-out-alt" label="Logout" onClick={() => navigate("/login")} />
      </div>

      {/* Main Content */}
      <div style={styles.main}>
        <div style={styles.topBar}>
          <h1 style={styles.title}>Welcome, Student</h1>
          <button style={styles.logoutBtn} onClick={() => navigate("/login")}>Logout</button>
        </div>

        <div style={styles.cardGrid}>
          <DashboardCard
            icon="fa-folder"
            title="My Projects"
            content="Check your assigned projects and manage submissions."
            buttonLabel="View Projects"
            onClick={() => navigate("/student-projects")}
          />
          <DashboardCard
            icon="fa-list-check"
            title="Assignments"
            content="Submit assignments and track deadlines easily."
            buttonLabel="View Assignments"
            onClick={() => navigate("/student-assignments")}
          />
          <DashboardCard
            icon="fa-flag"
            title="Milestones"
            content="Track progress milestones for your ongoing projects."
            buttonLabel="Track Milestones"
            onClick={() => navigate("/student-milestones")}
          />
          <DashboardCard
            icon="fa-file-alt"
            title="Progress Report"
            content="Download and review your performance reports."
            buttonLabel="View Report"
            onClick={() => navigate("/student-report")}
          />
          <DashboardCard
            icon="fa-folder-open"
            title="Resources"
            content="Access study materials, references, and resources."
            buttonLabel="Open Resources"
            onClick={() => navigate("/student-resources")}
          />
          <DashboardCard
            icon="fa-cog"
            title="Settings"
            content="Update your profile, password, and preferences."
            buttonLabel="Update Settings"
            onClick={() => navigate("/student-settings")}
          />
        </div>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label, onClick }) => (
  <div style={styles.sidebarItem} onClick={onClick}>
    <i className={`fas ${icon}`} style={styles.sidebarIcon}></i>
    <span>{label}</span>
  </div>
);

const DashboardCard = ({ icon, title, content, buttonLabel, onClick }) => (
  <div style={styles.card}>
    <div style={styles.cardHeader}>
      <i className={`fas ${icon}`} style={styles.cardIcon}></i>
      <span style={styles.cardTitle}>{title}</span>
    </div>
    <div style={styles.cardContent}>{content}</div>
    <button style={styles.cardButton} onClick={onClick}>{buttonLabel}</button>
  </div>
);

const styles = {
  container: {
    display: "flex",
    width: "100vw",
    height: "100vh",
    background: "#f6f7f9",
    fontFamily: "Poppins, sans-serif",
    overflow: "hidden"
  },
  sidebar: {
    width: "320px",
    background: "#18202a",
    display: "flex",
    flexDirection: "column",
    paddingTop: "28px",
    fontFamily: "Poppins, sans-serif"
  },
  sidebarHeader: {
    fontWeight: "bold",
    fontSize: "28px",
    marginBottom: "28px",
    color: "#ffc72c",
    paddingLeft: "28px"
  },
  sidebarItem: {
    display: "flex",
    alignItems: "center",
    padding: "15px 30px",
    color: "#fff",
    fontSize: "18px",
    cursor: "pointer",
    gap: "20px",
    userSelect: "none",
    transition: "background-color 0.2s",
  },
  sidebarIcon: {
    color: "#fff",
    fontSize: "20px",
    minWidth: "24px"
  },
  main: {
    flex: 1,
    padding: "30px 50px",
    overflowY: "auto"
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  title: {
    fontSize: "40px",
    fontWeight: 700,
    margin: 0,
    color: "#18202a"
  },
  logoutBtn: {
    padding: "10px 28px",
    background: "#ffc72c",
    border: "none",
    borderRadius: "10px",
    fontWeight: 600,
    color: "#222",
    fontSize: "18px",
    cursor: "pointer"
  },
  cardGrid: {
    marginTop: "37px",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "34px"
  },
  card: {
    background: "#fff",
    borderRadius: "18px",
    padding: "36px 32px 24px 32px",
    boxShadow: "0 8px 24px rgba(17,38,146,.08)",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    minWidth: "310px"
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    fontSize: "28px",
    fontWeight: 700
  },
  cardIcon: {
    color: "#18202a",
    fontSize: "28px"
  },
  cardTitle: {
    color: "#18202a"
  },
  cardContent: {
    fontSize: "17px",
    color: "#5f6368",
    textAlign: "left"
  },
  cardButton: {
    marginTop: "16px",
    padding: "13px 0",
    width: "60%",
    alignSelf: "flex-start",
    background: "#ffc72c",
    color: "#222",
    fontWeight: 700,
    border: "none",
    borderRadius: "8px",
    fontSize: "18px",
    cursor: "pointer"
  }
};

export default StudentDashboard;
