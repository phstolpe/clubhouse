const { Router } = require("express");
const usersController = require("../controllers/usersController.js");

usersRouter = Router();

usersRouter.get("/membership", usersController.showMembershipForm);
usersRouter.post("/membership", usersController.checkMembershipOrAdminshipPassword);

usersRouter.get("/new-message", usersController.showMessageForm);
usersRouter.post("/messages", usersController.postNewMessage);

usersRouter.get('/', usersController.getMessages);
usersRouter.post("/messages/:id", usersController.adminRemoveMessage);




module.exports = usersRouter;


