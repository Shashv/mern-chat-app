const express = require("express");
const { BACKEND_PORT_BABAJI } = require("./constants");
const app = express();
app.listen(BACKEND_PORT_BABAJI, () => `LISTENING ON PORT ${BACKEND_PORT_BABAJI}`);