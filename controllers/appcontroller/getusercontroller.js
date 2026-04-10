const asyncHandler = require("express-async-handler");
const {userValidateToken} = require("../../errorhandler/usermiddleware")


const getDashboardUser = asyncHandler(async (req, res) => {
  // req.user is set by middleware
  if (!req.user) {
    return res.status(401).json({ message: "User not found" });
  }

  res.status(200).json(req.user);
});

module.exports = { getDashboardUser} ;