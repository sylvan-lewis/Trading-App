import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Trading App</h2>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>
          Dashboard
        </Link>
        <Link to="/quotes" style={styles.link}>
          Quotes
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 24px",
    backgroundColor: "#1e293b",
    color: "#ffffff",
  },
  logo: { margin: 0, fontSize: "1.2rem" },
  links: { display: "flex", gap: "16px" },
  link: { color: "#e2e8f0", textDecoration: "none", fontWeight: 500 },
};

export default Navbar;