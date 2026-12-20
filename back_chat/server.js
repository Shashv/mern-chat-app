const express = require("express");
const { BACKEND_PORT_BABAJI } = require("./constants");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
    const headers = req.headers();
    console.log("Headers", headers);
    next();
    res.writeHead(200, "Hello 200 babaji");
});

app.listen(BACKEND_PORT_BABAJI, () => `LISTENING ON PORT ${BACKEND_PORT_BABAJI}`);