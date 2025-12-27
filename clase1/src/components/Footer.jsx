import React from "react";
function Footer({ ref }) {
  return (
    <footer
      style={{
        backgroundColor: "#f1f1f1",
        padding: "10px",
        textAlign: "center",
        marginTop: "20px",
      }}
    >
      <p>{ref}</p>
    </footer>
  );
}
export default Footer;
