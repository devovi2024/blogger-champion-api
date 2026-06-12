const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exist = await User.findOne({ email });
    if (exist) {
      return res.status(400).json({ message: "User already exists" });
    }
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashed,
    });
    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user._id),
    });
  } catch (err) {
    console.log("REGISTER ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
      token: generateToken(user._id),
    });
  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

exports.me = async (req, res) => {
  res.json(req.user);
};











// const User = require("../models/User");
// const bcrypt = require("bcryptjs");
// const generateToken = require("../utils/generateToken");
// const generateResetToken = require("../utils/generateResetToken");
// const sendEmail = require("../utils/sendEmail");

// // REGISTER
// exports.register = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;
//     const exist = await User.findOne({ email });
//     if (exist) return res.status(400).json({ message: "User exists" });
//     const hashed = await bcrypt.hash(password, 10);
//     const user = await User.create({
//       name,
//       email,
//       password: hashed,
//     });
//     res.json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       token: generateToken(user._id),
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // LOGIN
// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email });
//     if (user && (await bcrypt.compare(password, user.password))) {
//       return res.json({
//         _id: user._id,
//         name: user.name,
//         email: user.email,
//         token: generateToken(user._id),
//       });
//     }
//     res.status(401).json({ message: "Invalid credentials" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // ME
// exports.me = async (req, res) => {
//   res.json(req.user);
// };

// // UPDATE PROFILE
// exports.updateProfile = async (req, res) => {
//   const user = await User.findById(req.user._id);
//   if (user) {
//     user.name = req.body.name || user.name;
//     user.avatar = req.body.avatar || user.avatar;
//     const updated = await user.save();
//     res.json(updated);
//   }
// };

// // CHANGE PASSWORD
// exports.changePassword = async (req, res) => {
//   const user = await User.findById(req.user._id);
//   const match = await bcrypt.compare(req.body.oldPassword, user.password);
//   if (!match) return res.status(400).json({ message: "Wrong password" });
//   user.password = await bcrypt.hash(req.body.newPassword, 10);
//   await user.save();
//   res.json({ message: "Password updated" });
// };

// // FORGOT PASSWORD
// exports.forgotPassword = async (req, res) => {
//   const user = await User.findOne({ email: req.body.email });
//   if (!user) return res.status(404).json({ message: "User not found" });
//   const resetToken = generateResetToken();
//   user.resetPasswordToken = resetToken;
//   user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;
//   await user.save();
//   await sendEmail(
//     user.email,
//     "Password Reset",
//     `Reset Token: ${resetToken}`
//   );
//   res.json({ message: "Reset email sent" });
// };

// // RESET PASSWORD
// exports.resetPassword = async (req, res) => {
//   const user = await User.findOne({
//     resetPasswordToken: req.params.token,
//     resetPasswordExpire: { $gt: Date.now() },
//   });

//   if (!user) return res.status(400).json({ message: "Invalid token" });
//   user.password = await bcrypt.hash(req.body.password, 10);
//   user.resetPasswordToken = undefined;
//   user.resetPasswordExpire = undefined;
  
//   await user.save();
//   res.json({ message: "Password reset successful" });
// };