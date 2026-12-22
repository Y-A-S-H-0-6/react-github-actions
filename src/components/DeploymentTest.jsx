
import React from "react";

const DeploymentTest = () => {
  return (
    <section
      style={{
        minHeight: "250px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #3e2723, #795548)",
        color: "#fff",
        textAlign: "center",
        padding: "40px 20px",
        margin: "30px 0",
        borderRadius: "16px",
      }}
    >
      <h1>🚀 CI/CD Deployment Successful!</h1>

      <p>
        New UI update successfully deployed through GitHub Actions and Vercel.
      </p>

      <h3>Version 3.0</h3>
    </section>
  );
};

export default DeploymentTest;
