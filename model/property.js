const mongoose = require("mongoose")

const amenitiesSchema = new mongoose.Schema({
  swimmingPool: { type: Boolean },
  security: { type: Boolean },
  park: { type: Boolean },
  marketAccess: { type: Boolean }
})

const floorSchema = new mongoose.Schema({
  floor:{type:Number,requied:true},
  description: { type: String, required: true },
})

const additionalInformationSchema = new mongoose.Schema({
  rooms: { type: Number, required: true },
  bathrooms: { type: Number, required: true },
  floorPlan: { type: [floorSchema] },
  nearByPlace: {
    type: [{
      placeName: String,
      distance: Number// it should be in km
    }]
  },
  otherInfo: { type: String }// can be any comment or additional information
})

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  propertyType: { type: String, required: true},
  propertyStatus: { type: String, required: true, enum: ["For Rent", "For Sale", "For Sale or Rent"] },// for rent,sale,both
  area: { type: Number, required: true }, // from 250 sq ft, to 300 sq ft

  address: {
    type: {
      unit: Number,
      street: String,
      city: String,
      district: String,
      state: String,
      pincode: Number
    }, required: true
  },

  yearOfConstruction: { type: Number, required: true },
  listingStatus: { type: String, required: true }, // is published or unpusblished
  amenities: { type: [mongoose.Types.ObjectId], ref:"Amenity", required: true, default:[] },
  imageUrl: { type: String },
  additionalInformation: { type: additionalInformationSchema, required: true },
  location:{type:mongoose.Types.ObjectId,ref:"Location",required:true},
  propertyStage:{type:String,enum:["Ready to Move","Under Construction"],required:true},
  // sale specific properties
  builderName: { type: String },
  pricePerSqFt: { type: Number },
  priceFrom: { type: Number },// from 5 lakh to 10 lakh
    priceTo: { type: Number },// from 5 lakh to 10 lakh
      priceFromInWords: { type: Number },// from 5 lakh to 10 lakh
      priceToInWords: { type: Number },// from 5 lakh to 10 lakh


  //rent specific properties
  rent: { type: Number }
},{timestamps:true})

// propertySchema.post('find', function (result) {
//   // const fileBuffer = fs.readFileSync(path.resolve(property.imageUrl))
//   // const base64File = fileBuffer.toString("base64");
//   result.title = "vansh"
//   console.log("result", result)
// })


propertySchema.methods.toJSON = function () {
  const obj = this.toObject();
  try {
    const fs = require("fs");
    const path = require("path");
    const fileBuffer = fs.readFileSync(path.resolve(obj.imageUrl));
    obj.imageBase64 = fileBuffer.toString("base64");
  } catch (err) {
    obj.imageBase64 = null; // fallback if file missing
  }

  return obj;
};

const Property = mongoose.model("Property", propertySchema)

module.exports = Property;