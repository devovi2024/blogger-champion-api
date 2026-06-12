// const express = require("express");
// const {
//   register,
//   login,
//   me,
//   updateProfile,
//   changePassword,
//   forgotPassword,
//   resetPassword,
// } = require("../controllers/authController");
// const protect = require("../middleware/authMiddleware");
// const router = express.Router();
// router.post("/register", register);
// router.post("/login", login);
// router.get("/me", protect, me);
// router.put("/profile", protect, updateProfile);
// router.put("/change-password", protect, changePassword);
// router.post("/forgot-password", forgotPassword);
// router.post("/reset-password/:token", resetPassword);

// module.exports = router;


const express = require("express");
const {
  register,
  login,
  me,
} = require("../controllers/authController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, me);

module.exports = router;