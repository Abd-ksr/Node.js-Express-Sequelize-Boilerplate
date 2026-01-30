const { authenticateToken, autherizeRoles } = require("../middlewares/authMiddleware");
const { admin, magager, user, createUser, updateUser,deleteUser , allUsers } = require("../controllers/userController");

const express = require("express");
const router = express.Router();
const validateFields = require('../middlewares/validateMiddleware');
const { createUserValidator } = require('../validator/userValidator');

//router.use(logger);
router.post("/createUser", createUserValidator(), validateFields, createUser);
router.post("/updateUser", updateUser);
router.delete("/:id", deleteUser);
router.get("/allUsers", allUsers);

router.get("/admin", authenticateToken, autherizeRoles('admin'), admin);
router.get("/manager",authenticateToken,autherizeRoles('manager'),magager);
router.get("/user",authenticateToken, user);



/*router
  .route("/:id")  
  .get((req, res) => {
    console.log(req.user);
    const id = req.params.id;
    res.send("get users" + id + req.user);
  })
  .put((req, res) => {
    const id = req.params.id;
    res.send("get new user" + id);
  })
  .delete((req, res) => {
    const id = req.params.id;
    res.send("get new user" + id);
  });

const users = [{name: 'abd'}, {name: 'ksr'}]
router.param('id',(req, res, next, id)=> {
    req.user = users[id];
    next();
})

router.get("/new", (req, res) => {
  res.send("get new user");
});

function logger(req,res, next) {
    console.log('>>>>>>>>>>>>>>>>>'+req.originalUrl);
    next();
  }
    */

module.exports = router;
