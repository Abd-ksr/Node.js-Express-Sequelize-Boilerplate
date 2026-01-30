require("dotenv").config();

const { InternalServerError, NotFoundError } = require("../utils/error/errorHandlers");
const { User, Profile, Role } = require("../models");
const { comparePassword, generateAccessToken } = require("../utils/auth/authUtils");

const login = async (req, res) => {
  const { email, password } = req.body;

  const queryUser = await User.findOne({
    where: { email: email },
    include: [
      {
        // to add role name
        model: Role,
        attributes: ["name"],
      },
      {
        // to add profile details
        model: Profile,
        attributes: {
          exclude: ["phone"],
        },
      },
    ],
    attributes: { exclude: ["lastName", "phone"] },
  });
  const availableUser = queryUser?.toJSON();
  if (!availableUser) {
    throw new NotFoundError("Wrong Username");
  }
 
  try {
    const isMatch = await comparePassword(password, availableUser.password);

    if (isMatch) {
      delete availableUser.password; //  remove password from user object
      const accessToken = generateAccessToken(availableUser); //jwt.sign(availableUser, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '1h' });

      res.status(201).json({ accessToken: accessToken });
    } else {
      throw new NotFoundError("Username/Password wrong");
    }
  } catch (error) {
    throw new InternalServerError("Error in user login", error);
  }
};

module.exports = {
  login,
};
