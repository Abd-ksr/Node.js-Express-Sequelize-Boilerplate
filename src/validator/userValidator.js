const { check } = require("express-validator");

const loginValidator = () => {
  return [
    check("email").trim().escape()
      .notEmpty().withMessage("Required")
      .isEmail().withMessage("Not a valid email"),
    check("password").trim().escape()
      .notEmpty().withMessage("required")
  ];
};

//'firstName','lastName','email','password', "roleId"
const createUserValidator = () => {
 return [
  check("firstName").trim().escape()
    .notEmpty().withMessage("Required"),
  check("lastName").trim().escape()
    .notEmpty().withMessage("Required"),
  check("email").trim().escape()
    .notEmpty().withMessage("Required")
    .isEmail().withMessage("Not a valid email"),
  check("password").trim().escape()
    .notEmpty().withMessage("Required"),
  check("roleId").trim().escape()
    .notEmpty().withMessage("Required")
 ]
}

module.exports = {
  loginValidator,
  createUserValidator
};
