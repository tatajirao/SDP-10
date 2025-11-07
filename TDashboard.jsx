import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const sidebarItems = [
  { icon: "fa-home", label: "Dashboard", route: "/tdashboard" },
  { icon: "fa-users", label: "View groups", route: "/tcheckgroup" },
  { icon: "fa-folder-open", label: "Resources", route: "/teacher-resources" },
  { icon: "fa-home", label: "Assign project", route: "/assign-project" },
  { icon: "fa-users", label: "View Students", route: "/view-students" },
  { icon: "fa-envelope", label: "Messages", route: "/teachers-messages" },
  { icon: "fa-user", label: "Profile", route: "/tprofile" },
  { icon: "fa-undo", label: "Correction", route: "/corrections" },
  { icon: "fa-sign-out-alt", label: "Logout", route: "/login" }
];

const dashboardStats = [
  { icon: "fa-graduation-cap", value: 120, label: "Total Students" },
  { icon: "fa-book", value: 15, label: "Active Projects" },
  { icon: "fa-list-check", value: 5, label: "Pending Tasks" },
  { icon: "fa-envelope", value: 8, label: "Unread Messages" }
];

const initialGroups = [
  { group: "Group 1", project: "AI Chatbot", status: "Completed", progress: 100, grade: "A+" },
  { group: "Group 2", project: "Web Portal", status: "In Progress", progress: 60, grade: "" },
  { group: "Group 3", project: "Data Analysis", status: "Overdue", progress: 30, grade: "" }
];

const TDashboard = () => {
  const navigate = useNavigate();
  const [groups] = useState(initialGroups);

  useEffect(() => {
    if (!document.getElementById("fa-cdn")) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css";
      link.id = "fa-cdn";
      document.head.appendChild(link);
    }
  }, []);

  function ProgressBar({ value }) {
    return (
      <div style={{ height: 20, borderRadius: 9, background: "#e5e5e5", width: 180, display: "inline-block", overflow: "hidden" }}>
        <div style={{
          height: 20,
          borderRadius: 9,
          background: value === 100 ? "#22c55e" : value > 30 ? "#ffc72c" : "#dc2626",
          width: `${value}%`,
          color: "#232b32",
          fontWeight: 700,
          fontSize: 15,
          textAlign: "center",
          lineHeight: "20px"
        }}>{value}%</div>
      </div>
    );
  }

  const getStatusStyle = status =>
    status === "Completed"
      ? { color: "#22c55e", fontWeight: 600 }
      : status === "In Progress"
        ? { color: "#eab308", fontWeight: 600 }
        : { color: "#dc2626", fontWeight: 600 };

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}><span style={{ color: "#ffc72c" }}>Teacher Panel</span></div>
        {sidebarItems.map((item) => (
          <SidebarItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            active={item.route === "/tdashboard"}
            onClick={() => navigate(item.route)}
          />
        ))}
      </div>
      <div style={styles.contentArea}>
        <div style={styles.topBar}>
          <h1 style={styles.title}>Teacher Dashboard</h1>
          <button style={styles.logoutBtn} onClick={() => navigate("/login")}>Logout</button>
        </div>

        <div style={styles.statsRow}>
          {dashboardStats.map((stat) => (
            <div key={stat.label} style={styles.statCard}>
              <i className={`fas ${stat.icon}`} style={styles.statIcon}></i>
              <div>
                <div style={{ ...styles.statValue, color: "#18202a" }}>{stat.value}</div>
                <div style={styles.statLabel}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.cardSection}>
          <div style={{ fontWeight: 700, fontSize: "24px", marginBottom: 14, color: "#18202a" }}>
            Recent Group Projects
          </div>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Group</th>
                <th style={styles.th}>Project</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Progress</th>
                <th style={styles.th}>Grade</th>
              </tr>
            </thead>
            <tbody>
              {groups.map(g => (
                <tr key={g.group}>
                  <td style={{ ...styles.td, color: "#18202a" }}>{g.group}</td>
                  <td style={{ ...styles.td, color: "#18202a" }}>{g.project}</td>
                  <td style={{ ...styles.td, ...getStatusStyle(g.status) }}>{g.status}</td>
                  <td style={styles.td}><ProgressBar value={g.progress} /></td>
                  <td style={styles.td}>
                    <input
                      type="text"
                      value={g.grade}
                      placeholder="-"
                      readOnly
                      style={styles.gradeInput}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label, active, onClick }) => (
  <div
    onClick={onClick}
    style={{
      ...styles.sidebarItem,
      backgroundColor: active ? "#ffc72c" : "transparent",
      color: active ? "#18202a" : "#fff",
    }}
  >
    <i className={`fas ${icon}`} style={styles.sidebarIcon}></i>
    <span>{label}</span>
  </div>
);

const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    width: "100vw",
    background: "#f6f7f9",
    fontFamily: "Poppins,sans-serif"
  },
  sidebar: {
    width: "320px",
    background: "#18202a",
    paddingTop: "28px",
    display: "flex",
    flexDirection: "column"
  },
  sidebarHeader: {
    fontWeight: "bold",
    fontSize: "28px",
    color: "#ffc72c",
    paddingLeft: "28px",
    marginBottom: "28px"
  },
  sidebarItem: {
    cursor: "pointer",
    padding: "15px 32px",
    display: "flex",
    gap: "18px",
    alignItems: "center",
    fontSize: "18px",
    userSelect: "none"
  },
  sidebarIcon: {
    fontSize: "20px",
    width: "24px",
    minWidth: "24px"
  },
  contentArea: {
    flexGrow: 1,
    padding: "36px 50px",
    overflowY: "auto"
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  title: {
    fontWeight: 700,
    fontSize: "40px",
    color: "#18202a",
    margin: 0
  },
  logoutBtn: {
    background: "#ffc72c",
    color: "#222",
    border: "none",
    borderRadius: "10px",
    padding: "10px 28px",
    fontWeight: 600,
    fontSize: "18px",
    cursor: "pointer"
  },
  statsRow: {
    display: "flex",
    gap: "34px",
    marginBottom: "23px",
    marginTop: "18px",
  },
  statCard: {
    flex: 1,
    background: "#fff",
    borderRadius: "18px",
    display: "flex",
    alignItems: "center",
    boxShadow: "0 8px 24px rgba(17,38,146,.10)",
    gap: "22px",
    padding: "28px 30px"
  },
  statIcon: {
    fontSize: "38px",
    color: "#ffc72c"
  },
  statValue: {
    fontWeight: 900,
    fontSize: "27px"
  },
  statLabel: {
    color: "#7a7a7a",
    fontWeight: 400,
    fontSize: "17px"
  },
  cardSection: {
    marginTop: 26,
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 8px 24px rgba(17,38,146,.08)",
    padding: "20px 19px 23px 19px"
  },
  table: {
    width: "100%",
    borderCollapse: "separate"
  },
  th: {
    backgroundColor: "#171e2b",
    color: "#fff",
    fontWeight: 700,
    fontSize: "18px",
    padding: "13px 14px",
    textAlign: "left",
    borderTopLeftRadius: "7px",
    borderTopRightRadius: "7px"
  },
  td: {
    padding: "14px 16px",
    background: "#fff",
    fontSize: "17px",
    borderTop: "1px solid #f0f0f0"
  },
  gradeInput: {
    padding: "6px",
    fontSize: "16px",
    width: "70px",
    borderRadius: "6px",
    border: "1px solid #d8d9db",
    outline: "none",
    color: "#18202a"
  }
};

export default TDashboard;
