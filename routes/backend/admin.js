const mongoose=require("mongoose")
const express=require("express")
const User=require("../../model/user");
const Lead = require("../../model/lead");
const agentRouter=require("./agentForAdmin");

const router = express.Router();

// POST: Create a new lead
// router.post("/", async (req, res) => {
//   try {
//     const lead = await Lead.create(req.body); // req.body must match schema
//     res.status(201).json({
//       success: true,
//       message: "Lead created successfully",
//       data: lead
//     });
//   } catch (err) {
//     res.status(400).json({
//       success: false,
//       message: "Error creating lead",
//       error: err.message
//     });
//   }
// });

// GET: Fetch all Agent
// router.get("/agents", async (req, res) => {
//   try {
//     const agents = await User.find({role:"agent"});
//     console.log(agents)
//     res.status(200).json({
//       success: true,
//       message: "agent fetched successfully",
//       data: agents
//     });
//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       message: "Error fetching leads",
//       error: err.message
//     });
//   }
// });

router.patch("/lead/:id", async (req, res) => {
  try {
    const {id}=req.params
    console.log(id);
    const lead = await Lead.findByIdAndUpdate(id,req.body); // req.body must match schema
    if(!lead){
      return res.status(404).json({
        success:false,
        message:"Lead Not found"
      })
    }

    res.status(201).json({
      success: true,
      message: "Lead created successfully",
      data: lead
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Error: Not able to update",
      error: err.message || "internal server error"
    });
  }
});

router.use("/agent",agentRouter)


// GET: Fetch single lead by ID
// router.get("/:id", async (req, res) => {
//   try {
//     const lead = await Lead.findById(req.params.id);
//     if (!lead) {
//       return res.status(404).json({ success: false, message: "Lead not found" });
//     }
//     res.status(200).json({
//       success: true,
//       data: lead
//     });
//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       message: "Error fetching lead",
//       error: err.message
//     });
//   }
// });

module.exports = router;
