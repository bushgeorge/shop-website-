const admin = require("./admin");
app.get("/admin/dashboard", admin.getDashboard);
