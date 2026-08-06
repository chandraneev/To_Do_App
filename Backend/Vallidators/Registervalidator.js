const { body } = require("express-validator");

exports.Registervalidator = [
  body("firstname")
    .notEmpty()
    .withMessage("Firstname is required"),

  body("lastname")
    .notEmpty()
    .withMessage("Lastname is required"),

  body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email address"),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters"),

  body("citystate")
    .notEmpty()
    .withMessage("City, state is required"),
     
  body("gender")
    .notEmpty()
    .withMessage("Gender is required"),
];