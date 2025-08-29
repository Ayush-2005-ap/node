const User = require('../models/user')

async function handleGetAllUser (req, res) {
    const allDbUsers = await User.find({})
    res.status(200).json(allDbUsers);
}

async function handleGetAllUserById (req,res){
    const user = await User.findById(req .params.id)
    if (!user) {
        return res.status(404).json({ Error: "No User found" })
    }
    res.json(user);
}

async function handlePostUser (req,res) {
   
    const body = req.body;
    if (!body || !body.first_name || !body.last_name || !body.email || !body.gender || !body.job_title) {
        return res.status(400).json({ msg: "All fields are required!" });
    }

    const result = await User.create({
        firstName: body.first_name,
        lastName: body.last_name,
        email: body.email,
        gender: body.gender,
        jobTitle: body.job_title,
    });

    console.log("Result", result);
    return res.status(201).json({msg: "User Added!" , id: result._id})
}

async function handlePatchById (req,res) {
    await User.findByIdAndUpdate(req.params.id, {lastName: "Changed"})
    res.json({ send: "user updated" })
}

async function handleDeleteById (req,res){
    await User.findByIdAndDelete(req.params.id)
    res.json({send: "Deleted"})
}

module.exports={
    handleGetAllUser,
    handleGetAllUserById,
    handlePostUser,
    handlePatchById,
    handleDeleteById,
}