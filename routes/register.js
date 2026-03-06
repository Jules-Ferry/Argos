const express = require("express")
const router = express.Router()
const userService = require("../services/userService")
const fileService = require("../services/fileService")
const permissionService = require("../services/permissionsService")

router.get("/", userService.isNotLogged, async (req, res) => {
    const file = await fileService.serveFile("register.html")
    return res.sendFile(file)
})

router.post("/", userService.isNotLogged, async (req, res) => {
    const { username, password } = req.body
    await userService.register({ username, password })
    await permissionService.setDefaultPermission(username)
    return res.redirect("/login")
})

module.exports = router