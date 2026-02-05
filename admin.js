const data = require("./data");

exports.getDashboard = (req, res) => {
  res.json({
    totalRetailers: data.retailers.length,
    activeShelves: data.shelves.filter(s => s.active).length,
    expiringSoon: data.shelves.filter(s => {
      return (new Date(s.expiry) - new Date()) < 3 * 24 * 60 * 60 * 1000;
    })
  });
};
