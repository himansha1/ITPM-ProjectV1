import express from "express";
import { registerSuperAdmin,createStaff,getAllUsers } from "../controller/adminController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/register-superadmin", registerSuperAdmin);

router.post(
    "/create-staff",
    authMiddleware,
    authorizeRoles("superadmin"),
    createStaff
);

router.get(
    "/all-users",
    authMiddleware,
    authorizeRoles("superadmin"),
    getAllUsers
);

export default router;
