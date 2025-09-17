const Property = require("../model/property")
const fs = require("fs")
const path = require("path")

const createProperty = async (req, res) => {
  try {
  
    console.log(req.file)
    const property = new Property({ ...req.body, imageUrl: req.file.path });
    const result = await property.save()
    console.log(result)
    res.status(201).json({
      message: "Success: Property uploaded successfully",
      success: true
    });
  } catch (err) {
    if (err.name === "ValidationError") {
      // Extract readable messages
      let messages = {};
      for (let field in err.errors) {
        messages[field] = err.errors[field].message;
      }
      return res.status(500).json({ success: false, message: messages });
    }
    res.status(500).json({ success: false, message: err.message || "Server error" });
  }
}

const editProperty = async (req, res) => {
  try {
    const {id} = req.params;
    let path="";
    if(req.file){
      path=req.file.path
    }else{
      path=req.body.existingImage || null;
    }

    console.log( {...req.body,imageURl:path}, req.body.floorplan)
    
    const property = await Property.findByIdAndUpdate(id, {...req.body,imageURl:path}, { new: true })

    res.status(201).json({
      success:true,
      message: "Success:Property Updated successfully",
      data: property
    });
  } catch (error) {
    console.log(error)
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}

const getProperty = async (req, res) => {
  try {
    const { propertyId } = req.params;
    console.log("in get property")
    console.log(req.params)
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        error: "product not found",
        success: false
      })
    }
    const fileBuffer = fs.readFileSync(path.resolve(property.imageUrl))
    const base64File = fileBuffer.toString("base64");

    console.log(property)
    res.json({
      message: "Success: Property fetched successfully",
      data: property,
      fileData: base64File,
      fileType: path.extname(property.imageUrl)
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
}


const getAllProperty = async (req, res) => {
  try {
    const property = await Property.find({});
    if (!property) {
      return res.status(404).json({
        message: "product not found",
        success: false
      })
    }
    res.json({
      success: true,
      message: "Success: Property fetched successfully",
      data: property
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message
    });
  }
}

const getFilteredProperty=async(req,res)=>{
  // try{
  //   const {}=req.query
  // }catch(error)[

  // ]
}

module.exports = { createProperty, getProperty, getAllProperty,getFilteredProperty, editProperty }