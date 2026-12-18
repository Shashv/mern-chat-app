require("dotenv").config({
    path: "../.env"
})
const BACKEND_PORT_BABAJI = process.env.BACKEND_SERVER_HTTP_PORT;

module.exports = {
    BACKEND_PORT_BABAJI
}