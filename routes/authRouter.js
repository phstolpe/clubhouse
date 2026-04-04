const { body, validationResult } = require("express-validator");
const { Router } = require("express");
const passport = require("passport");
const authRouter = Router();
const authController = require("../controllers/authController.js");

const validateUser = [
	body('first_name').trim().notEmpty().withMessage("Needs a first name").isAlpha().withMessage("First name can only contain letters"),
	body('last_name').trim().notEmpty().withMessage("Needs a last name").isAlpha().withMessage("Last name can only contain letters"),
	body('username').trim().notEmpty().withMessage("Username cannot be empty"),
	body('password').notEmpty().withMessage("Needs a password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
	body('confirmPassword').custom((value, { req }) => { return value === req.body.password; }).withMessage("Passwords must match"),
	(req, res, next) => {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			return next(errors);
		}
		next();
	}

];

authRouter.get("/signup", authController.showSignUpForm);
authRouter.post("/signup", validateUser, authController.createUser);

authRouter.get("/login", authController.showLoginForm);
authRouter.post("/login", passport.authenticate("local", { successRedirect: "/", failureRedirect: "/login" }));

authRouter.get("/logout", authController.logoutUser);

module.exports = authRouter;

