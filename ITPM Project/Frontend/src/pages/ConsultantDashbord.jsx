import React, { useEffect } from 'react'
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";

const ConsultantDashbord = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = Cookies.get("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      const decoded = jwtDecode(token);

      if (decoded.role !== "consultant") {
        navigate("/login");
      }

    } catch (error) {
      navigate("/login");
    }

  }, [navigate]);


  return (
    <div>
      This is ConsultantDashbord
    </div>
  )
}

export default ConsultantDashbord

