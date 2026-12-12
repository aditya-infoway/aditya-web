import { useEffect } from "react";

const AdminRedirect = () => {
  useEffect(() => {
    window.location.href = "http://localhost:5174";
  }, []);

  return <p>Redirecting to admin...</p>;
};

export default AdminRedirect;
