const userRepository = require("../repositories/userRepository")
const permissionsRepository = require("../repositories/permissionsRepository")

async function grant(userId, permission){
    return permissionsRepository.grantPermission(userId, permission)
}

async function revoke(userId, permission) {
    return permissionsRepository.revokePermission(userId, permission)
}

async function has(userId, permission) {
    return permissionsRepository.hasPermission(userId, permission)
}

async function getForUser(userId) {
    return permissionsRepository.listUserPermissions(userId)
}

async function setDefaultPermission(username) {
    const potentialUser = userRepository.getUserByName(username)
    const userId = potentialUser.user.id
    permissionsRepository.grantPermission(userId, "applications.self.*")
}

function checkPermInEJS(userPermissions, required) {
    if (userPermissions.includes("*")) {
        return true
    }
    if (userPermissions.includes(required)) {
        return true
    }
    const subject = required.split(".")[0]
    if (userPermissions.includes(`${subject}.*`)) {
        return true
    }
    return false
}

module.exports = {
    has,
    grant,
    revoke,
    getForUser,
    checkPermInEJS,
    setDefaultPermission
}