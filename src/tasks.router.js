const { Router } = require("express");
const controller = require("./tasks.controller");

const router = Router();

router.get("/tasks", controller.getTasks);

module.exports = router;
