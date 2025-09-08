const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/userModel");
const { v4: uuidv4 } = require("uuid");

const handleLogin = async (req, res) => {
  const { user, password } = req.body;
  if (!user || !password)
    res.status(400).json({ message: "Username and Password are required" });

  let foundUser = await User.findOne({ username: user }).exec();
  // res.status(200).json({ message: foundUser });
  if (!foundUser) res.status(401).json({ message: "User not Found" });

  const match = await bcrypt.compare(password, foundUser.password);
  if (!match) res.status(401).json({ message: "User not Found" });

  const accessToken = jwt.sign(
    {
      username: foundUser.username,
    },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: "1d" }
  );

  const refreshToken = jwt.sign(
    { username: foundUser.username },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: "1d" }
  );
  // const finalUser = [...foundUser, { refreshToken: refreshToken }];
  // foundUser.refreshToken = refreshToken;
  const result = { ...foundUser._doc, refreshToken };
  foundUser.refreshToken = refreshToken;
  await foundUser.save();

  res.cookie("jwt", refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "None",
    maxAge: 24 * 60 * 60 * 1000,
  });
  const returnedUser = {
    id: foundUser?._id,
    accessToken,
  };
  // console.log("finalUser ", result);
  res.status(200).json({ message: returnedUser });
  // foundUser.refreshToken = refreshToken;
  // const result = await finalUser.save();

  // res.status(200).json({ message: finalUser });
};

const handleSignUp = async (req, res) => {
  const { user, password } = req.body;
  if (!user || !password)
    return res
      .status(400)
      .json({ message: "Username and Password are required" });

  const foundUser = await User.findOne({ username: user }).exec();
  if (foundUser) {
    return res.status(200).json({ message: "User Already Exists" });
  }

  try {
    const hashedPwd = await bcrypt.hash(password, 6);
    const result = await User.create({
      id: uuidv4(),
      username: user,
      password: hashedPwd,
      createdAt: new Date().toLocaleDateString(),
      updatedAt: new Date().toLocaleDateString(),
    });

    // res.cookie("jwt", refreshToken, {
    //   httpOnly: true,
    //   secure: true,
    //   sameSite: "None",
    //   maxAge: 24 * 60 * 60 * 1000,
    // });
    // // Send authorization roles and access token to user
    // res.json({ accessToken });
    res.status(201).json({ message: `New user ${user} created!` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

  // res.status(200).json({ message: "Auth Signup route working" });
};

const handleUpdateAcc = async (req, res) => {
  res.status(200).json({ message: "Auth Update route working" });
};

const handleDeleteAcc = async (req, res) => {
  const { id } = req.body;
  if (!id) return res.status(400).json({ message: "Id is required!" });

  try {
    const deletedUser = await User.deleteOne({ id: id }).exec();
    if (deletedUser)
      res.status(200).json({ message: `Category with id ${id} is deleted!` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
  // res.status(200).json({ message: "Auth Delete route working" });
};

module.exports = {
  handleLogin,
  handleSignUp,
  handleDeleteAcc,
  handleUpdateAcc,
};
