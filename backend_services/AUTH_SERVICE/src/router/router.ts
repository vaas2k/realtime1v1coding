import { Router } from "express";
import authController from "../controllers/auth_controller";
const router: Router = Router(); 

router.get("/", (req, res) => {
  res.send("Hello from Express + TypeScript!");
});

router.post("/signin",authController.signIn);
router.post('/create-account',authController.createAccount);
router.post('/forget-password',authController.forgetPassword);
router.post('/reset-password',authController.resetPassword);


export default router;