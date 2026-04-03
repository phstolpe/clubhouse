const { Router } = require("express");
const usersController = require("../controllers/usersController.js");

usersRouter = Router();

usersRouter.get("/membership", usersController.showMembershipForm);
usersRouter.post("/membership", usersController.checkMembershipPassword);

module.exports = usersRouter;


