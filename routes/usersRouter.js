const { Router } = require("express");
const usersController = require("../controllers/usersController.js");

usersRouter = Router();

usersRouter.get("/membership", usersController.showMembershipForm);
usersRouter.post("/membership", usersController.checkMembershipPassword);

usersRouter.get("/new-message", usersController.showMessageForm);
usersRouter.post("/messages", usersController.postNewMessage);

usersRouter.get('/', usersController.getMessages);



module.exports = usersRouter;


