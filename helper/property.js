const Property = require("../model/property.js")
const paginate=require("../utils/paginate")
const getAllProperty = async (filters = {}, option = {}, projection = null, populate = null)=>{
    return paginate(Property, filters, option, projection, populate);
}

module.exports=getAllLocation