import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
const SuperAdminDashbord = () => {

  const navigate = useNavigate();

  useEffect(() => {
    const token = Cookies.get("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const decoded = jwtDecode(token);

      if (decoded.role !== "superadmin") {
        navigate("/login");
      }

    } catch (error) {
      navigate("/login");
    }

  }, [navigate]);

  return (
    <div>
      This is SuperAdminDashbord
    </div>
  );
};

export default SuperAdminDashbord;