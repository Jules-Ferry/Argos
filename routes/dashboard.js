const express = require("express")
const router = express.Router()
const userService = require("../services/userService")
const permissionsService = require("../services/permissionsService")

router.get("/", userService.isLogged, async (req, res) => {
    return res.render("dashboard", { profile: req.user, hasPermission: (requiredPermission) => permissionsService.checkPermInEJS(req.user.permissions, requiredPermission) })
})

module.exports = router