const db = require("../models");
const { InternalServerError, BadRequestError } = require("../utils/error/errorHandlers");
const { generateHashedPassword } = require("../utils/auth/authUtils");
const User = db.User;

const admin = (req, res) => {
  res.send("Welcome admin");
};

const magager = (req, res) => {
  res.send("welcome manager");
};

const user = (req, res) => {
  res.send("welcome user");
};

const createUser = async (req, res) => {
  const hashedPassword = await generateHashedPassword(req.body.password);
  const newUser = {
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    email: req.body.email,
    password: hashedPassword,
    roleId:  req.body.roleId,
    profile: {     
      phone: req.body.phone,
      address: req.body.address,
    }  
  };
    //connection();
    User.sync();    
    const [user, created] = await User.findOrCreate({
      where: { email: newUser.email },
      defaults: newUser,
      include: ['profile'] // Include Profile model for nested creation
    });

    if(created) {
      res.status(201).json({message: `'${req.body.firstName}' user created successfully`, user: newUser});
    } else{
      throw new BadRequestError("Email already exists");
    }
};

const updateUser = async (req, res) => {
  const id = req.body.id;
  if(!id) {
    throw new BadRequestError('No id found to update user');
  }

  const [affectedRows] = await User.update(
      req.body, // New values
    {
      where: {
        id: id // Condition
      }
    }
  );
  if(affectedRows === 0) {
    throw new BadRequestError('No user found to update');
  }
  res.status(200).json({message: 'user updated successfully'});
}

const deleteUser = async(req,res)=> {
  const userId = req.params.id;
  if(!userId) {
    throw new BadRequestError('No id found to update user');
  }
  const affectedRows = await User.destroy({
    where: {
      id: userId
    }
  });

  if(affectedRows === 0) {
    throw new BadRequestError('No user found to delete');
  }
  res.status(200).json({message: 'user deleted successfully'});
}

const allUsers = async(req, res)=> {
  try {
    const users = await User.findAll();
    return res.status(200).json(users);
  } catch (error) {
    throw new InternalServerError('Error fetching users', error);
  } 
}

module.exports = {
  admin,
  magager,
  user,
  createUser,
  updateUser,
  deleteUser,
  allUsers
};
