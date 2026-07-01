function createAuthPayload() {
    return {
        username: process.env.USERNAME,
        password: process.env.PASSWORD
    }
}
module.exports = { createAuthPayload };