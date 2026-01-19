const express = require("express");
const router = express.Router();
const User = require("../models/user");

// GET ALL USERS
router.get("/", async (req, res) => {
  const allDBUsers = await User.find({});
  return res.json(allDBUsers);
});

// GET, PATCH, DELETE USER BY ID
router
  .route("/:id")

  // GET USER
  .get(async (req, res) => {
    const user = await User.findById(req.params.id);
    if (!user)
      return res.status(404).json({ error: "user not found" });

    return res.json(user);
  })

  // PATCH USER
  .patch(async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, {
      lastName: "Changed",
    });

    return res.json({ status: "Success" });
  })

  // DELETE USER
  .delete(async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    return res.json({ status: "Success" });
  });

// CREATE USER
router.post("/", async (req, res) => {
  const body = req.body;

  if (
    !body ||
    !body.first_name ||
    !body.last_name ||
    !body.email ||
    !body.gender ||
    !body.job_title
  ) {
    return res.status(400).json({ msg: "All fields are required" });
  }

  await User.create({
    firstName: body.first_name,
    lastName: body.last_name,
    email: body.email,
    gender: body.gender,
    jobTitle: body.job_title,
  });

  return res.status(201).json({ status: "Success" });
});

module.exports = router;