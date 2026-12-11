const getProfile = (req, res) => {
  res.json({
    message: "Profile data",
    user: req.user,
  });
};

const getAdminDashboard = (req, res) => {
  res.json({
    message: "Welcome Admin",
    user: req.user,
  });
};

module.exports = { getProfile, getAdminDashboard };
