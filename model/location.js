const mongoose = require("mongoose")
const locationSchema = new mongoose.Schema({
    locationName: { type: String, unique: true, collation: { locale: 'en', strength: 2 }, trim: true, required:true } // to compare case insensitive as it must be true
})

const Location = mongoose.model("Location", locationSchema)
module.exports = Location;