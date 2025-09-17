const express = require("express")
const router = express.Router()
require("dotenv").config()


const Property = require("../model/property.js")
const paginate = require("../utils/paginate.js")
const fs = require("fs")
const path = require("path")
const Lead = require("../model/lead.js")
const adminRouter = require("./frontend/admin.js")
const Location = require("../model/location.js")
const getAllAgents = require("../helper/agent.js")
const getAllLocation = require("../helper/location.js")


//GET
router.get("/", async (req, res) => {
    try {
        const response = await fetch(
            process.env.CLIENT_URL + "property/"
        )
        if (!response.ok) {
            throw new Error("API error" + response.status)
        }
        const propertyData = await response.json()

        res.render("index.ejs", {
            data: {
                property: propertyData.data
            }
        })


    } catch (error) {
        res.status(500).render("index-13.ejs", {
            data: { property: [] },
            error: "Could not load properties"
        })
    }
})

router.get("/filter", async (req, res) => {
    try {
        // console.log(propertyType, propertyStatus, bedrooms, bathrooms, area, amenities, maxPrice, minPrice)
        // --- Fetch attributes again (for dropdowns / filters UI) ---
        const [propertyTypeRes, amenityRes, propertyStatusRes] = await Promise.all([
            fetch(process.env.CLIENT_URL + "propertyAttribute/propertyType"),
            fetch(process.env.CLIENT_URL + "propertyAttribute/amenity"),
            fetch(process.env.CLIENT_URL + "propertyAttribute/propertyStatus"),
        ]);

        const [propertyTypeData, amenityData, propertyStatusData] = await Promise.all([
            propertyTypeRes.json(),
            amenityRes.json(),
            propertyStatusRes.json(),
        ]);

        const { propertyType, propertyStatus, bedrooms, bathrooms, area, amenities, maxPrice, minPrice } = req.query || {};
        if (!propertyType && !propertyStatus && !bedrooms && !bathrooms && !area && !amenities && !maxPrice && !minPrice) {
            console.log("when filters not selected")
            return res.render("filter-property1.ejs", {
                success: true,
                queried: false,
                message: "",
                data: {
                    amenity: amenityData.data,
                    propertyType: propertyTypeData.data,
                    propertyStatus: propertyStatusData.data,
                }
            });
        }

        console.log(propertyTypeData, amenityData, propertyStatusData)

        // --- Filter properties from your DB ---
        let query = {};
        if (propertyType) {
            query.propertyType = propertyType;
        }
        if (propertyStatus) query.propertyStatus = propertyStatus;
        if (bedrooms) query.bedrooms = bedrooms;
        if (bathrooms) query.bathrooms = bathrooms;
        if (area) {
            const [min, max] = area.split("-").map(Number);
            query.area = { $gte: min, $lte: max }
        }; // example filter
        // if (amenities && amenities.length) query.amenity = { $in: amenities };

        const { results, pagination } = await paginate(Property, query)

        let filteredProperties = results;

        console.log("filtered products", filteredProperties)
        // let filteredProperties = await Property.find(query);
        // Convert each Mongoose document into plain object (with your toJSON logic applied)
        filteredProperties = filteredProperties.map(doc => doc.toJSON());
        console.log("filtered products", filteredProperties);
        if (!filteredProperties || !filteredProperties.length) {
            return res.render("filter-property1.ejs", {
                success: true,
                message: "QUERY FAILED:Properties Not Found",
                queried: true,
                data: {
                    amenity: amenityData.data,
                    propertyType: propertyTypeData.data,
                    propertyStatus: propertyStatusData.data,
                }
            });
        }

        res.render("filter-property1.ejs", {
            success: true,
            message: "Properties fetched successfully",
            queried: true,
            data: {
                amenity: amenityData.data,
                propertyType: propertyTypeData.data,
                propertyStatus: propertyStatusData.data,
                properties: filteredProperties, // <-- return filtered results
                propertiesPagination: pagination
            }
        });
    } catch (error) {
        console.log(error);
        res.render("common/500.ejs", {
            success: false,
            message: "Failed: Internal Server Error",
            error: error.message
        });
    }
});

router.get("/emi-calculator", (req, res) => {
    try {
        res.render("emi-calculator.ejs", {})
    } catch (error) {
        console.log(error)
        res.render("common/500.ejs", {
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
})

router.get("/front-property/:id", async (req, res) => {
    try {
        console.log("in front-property")
        const { id } = req.params;
        const response = await fetch(process.env.CLIENT_URL + "property/" + id);
        if (!response) {
            throw new Error(" API error" + response.status)
        }
        const property = await response.json()
        console.log(property)
        res.status(200).render("property-single-v2.ejs", {
            success: true,
            message: "Success: Product Fetched",
            data: property.data
        })
    } catch (error) {
        res.render("property-single-v2.ejs", {
            success: false,
            message: "Failed: Product not Fetched",
            error: error.message || "Server Error"
        })
    }
})

router.get("/admin", async (req, res) => {
    try {
        // Using the model directly
        // const propertyDetails = await Property.aggregate([
        //     { $group: { _id: '$propertyStatus', count: { $sum: 1 } } }
        // ]);

        const propertyDetails = await Property.aggregate([
            // Use $facet to run multiple pipelines
            {
                $facet: {
                    // Pipeline for grouped data
                    groupedData: [
                        { $group: { _id: '$propertyStatus', count: { $sum: 1 } } },
                    ],
                    // Pipeline for total count
                    totalCount: [
                        { $count: "total" }
                    ]
                }
            },

            // Reshape the output
            {
                $project: {
                    data: '$groupedData',
                    total: { $arrayElemAt: ['$totalCount.total', 0] }
                }
            }
        ]);


        const leadDetails = await Lead.aggregate([
            // Use $facet to run multiple pipelines
            {
                $facet: {
                    // Pipeline for grouped data
                    groupedData: [
                        { $group: { _id: '$leadStatus', count: { $sum: 1 } } },
                    ],
                    // Pipeline for total count
                    totalCount: [
                        { $count: "total" }
                    ]
                }
            },

            // Reshape the output
            {
                $project: {
                    data: '$groupedData',
                    total: { $arrayElemAt: ['$totalCount.total', 0] }
                }
            }
        ]);

        // console.log(results[0]);
        // Output: { data: [{ _id: 'IT', count: 15 }, { _id: 'HR', count: 8 }], total: 23 }
        console.log(propertyDetails[0], leadDetails[0])
        res.render("admin/dashboard.ejs", {
            data: {
                propertyDetails: propertyDetails[0],
                leadDetails: leadDetails[0]
            }
        })
    } catch (error) {
        console.log(error)
        res.render("common/500.ejs")
    }
})

router.get("/admin/new-amenity", async (req, res) => {
    try {
        // Using the model directly
        res.render("admin/dashboard-new-amenity.ejs")

    } catch (error) {
        console.log(error)
        res.render("common/500.ejs", {
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
})



router.get("/admin/leads", async (req, res) => {
    try {
        const [lead, agents] = await Promise.all([
            fetch(process.env.CLIENT_URL + "leads"),
            fetch(process.env.CLIENT_URL + "backend/admin/agents")
        ])
        const leadData = await lead.json();
        const agentData = await agents.json();

        if (!leadData.data || !leadData.data.length) {
            throw new Error("Lead not found")
        }

        res.render("admin/dashboard-lead.ejs", {
            success: true,
            message: "Lead fetched successfully",
            data: {
                lead: leadData.data,
                agent: agentData.data
            }
        });
    }
    catch (error) {
        console.log(error);
        res.render("common/500.ejs", {
            success: false,
            message: "Failed: Internal Server Error",
            error: error.message
        })
    }
})

router.get("/admin/edit-property/:id", async (req, res) => {
    try {

        const { id } = req.params;
        const response = await fetch(process.env.CLIENT_URL + "property/" + id);
        const propertyType = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/propertyTypes.json"), "utf-8"))
        const propertyStatus = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/propertyStatus.json"), "utf-8"))
        let amenities = await fetch(process.env.CLIENT_URL + "propertyAttribute/amenity")
        amenities = await amenities.json()

        if (!response) {
            throw new Error(" API error" + response.status)
        }
        const property = await response.json()
        console.log(property, propertyType, propertyStatus)
        res.status(200).render("admin/dashboard-edit-property.ejs", {
            success: true,
            message: "Success: Product Fetched",
            data: {
                property: property.data,
                propertyType: propertyType,
                propertyStatus: propertyStatus,
                amenities: amenities.data
            }
        })
    } catch (error) {
        res.render("common/500.ejs", {
            success: false,
            message: "Failed: Product not Fetched",
            error: error.message || "Server Error"
        })
    }
})


router.get("/admin/amenities", async (req, res) => {
    try {
        const [amenities] = await Promise.all([
            fetch(process.env.CLIENT_URL + "propertyAttribute/amenity")])
        const amenitiesData = await amenities.json();

        console.log(amenitiesData)
        if (!amenitiesData.data || !amenitiesData.data.length) {
            throw new Error("Lead not found")
        }

        res.render("admin/dashboard-amenities.ejs", {
            success: true,
            message: "Amenities fetched successfully",
            data: {
                amenities: amenitiesData.data
            }
        });
    }
    catch (error) {
        console.log(error);
        res.render("common/500.ejs", {
            success: false,
            message: "Failed: Internal Server Error",
            error: error.message
        })
    }
})

//LOCATIONS
router.get("/admin/locations", async (req, res) => {
    try {

        res.render("admin/dashboard-locations.ejs", {
            success: true,
            message: "fetched successfully",
        });
    }
    catch (error) {
        console.log(error);
        res.render("common/500.ejs", {
            success: false,
            message: "Failed: Internal Server Error",
            error: error.message
        })
    }
})

router.get("/admin/new-location", async (req, res) => {
    try {
        // const [amenities] = await Promise.all([
        //     fetch(process.env.CLIENT_URL + "propertyAttribute/amenity")])
        // const amenitiesData = await amenities.json();

        // console.log(amenitiesData)
        // if (!amenitiesData.data || !amenitiesData.data.length) {
        //     throw new Error("Lead not found")
        // }

        res.render("admin/dashboard-new-location.ejs", {
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        res.render("common/500.ejs", {
            success: false,
            message: "Failed: Internal Server Error",
            error: error.message
        })
    }
})

router.get("/admin/edit-location/:id", async (req, res) => {
    try {
        const { id } = req.params
        const location = await Location.findById(id)
        res.render("admin/dashboard-edit-location.ejs", {
            success: true,
            message: "fetched successfully",
            data: {
                location: location
            }
        });
    }
    catch (error) {
        console.log(error);
        res.render("common/500.ejs", {
            success: false,
            message: "Failed: Internal Server Error",
            error: error.message
        })
    }
})



//AGENT
router.get("/admin/agents", async (req, res) => {
    try {
        const agents = await getAllAgents()
        console.log(agents.results)

        res.render("admin/dashboard-agent.ejs", {
            success: true,
            message: "Agent fetched successfully",
            data: {
                agent: agents.results,
                pagination: agents.pagination
            }
        });
    }
    catch (error) {
        console.log(error);
        res.render("common/500.ejs", {
            success: false,
            message: "Failed: Internal Server Error",
            error: error.message
        })
    }
})

router.get("/admin/new-agent", async (req, res) => {
    try {
        const { results, pagination } = await getAllLocation()
        res.render("admin/dashboard-new-agent.ejs", {
            success: true,
            message: "Agent fetched successfully",
            data: {
                location: results
            }
        });
    }
    catch (error) {
        console.log(error);
        res.render("common/500.ejs", {
            success: false,
            message: "Failed: Internal Server Error",
            error: error.message
        })
    }
})

router.get("/admin/edit-agent/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const agents = await getAllAgents({ _id: id })
        const location = await getAllLocation()
        console.log("agents", agents.results)
        res.render("admin/dashboard-edit-agent.ejs", {
            success: true,
            message: "Agent fetched successfully",
            data: {
                agent: agents.results[0],
                location: location.results
            }
        });
    }
    catch (error) {
        console.log(error);
        res.render("common/500.ejs", {
            success: false,
            message: "Failed: Internal Server Error",
            error: error.message
        })
    }
})



// router.get("/admin/edit-agent/:id", async (req, res) => {
//     try {




//         const id = req.params;

//         const locations=await Location.find()

//         const agentData = await agents.json();

//         if (!agentData.data || !agentData.data.length) {
//             throw new Error("Agents Data not found")
//         }

//         res.render("admin/dashboard-agent.ejs", {
//             success: true,
//             message: "Agent fetched successfully",
//             data: {
//                 agent: agentData.data,
//                 location:locations
//             }
//         });
//     }
//     catch (error) {
//         console.log(error);
//         res.render("common/500.ejs", {
//             success: false,
//             message: "Failed: Internal Server Error",
//             error: error.message
//         })
//     }
// })



// PROPERTY

router.get("/admin/properties-list", async (req, res) => {
    try {
        const [property] = await Promise.all([
            fetch(process.env.CLIENT_URL + "backend/property")
        ])

        const propertyData = await property.json();

        if (!propertyData.data || !propertyData.data.length) {
            throw new Error("Agents Data not found")
        }

        res.render("admin/dashboard-properties-listing.ejs", {
            success: true,
            message: "Agent fetched successfully",
            data: {

                properties: propertyData.data
            }
        });
    }
    catch (error) {
        console.log(error);
        res.render("common/500.ejs", {
            success: false,
            message: "Failed: Internal Server Error",
            error: error.message
        })
    }
})


router.get("/admin/submit-property", async (req, res) => {
    try {
        const propertyType = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/propertyTypes.json"), "utf-8"))
        const propertyStatus = JSON.parse(fs.readFileSync(path.join(__dirname, "../data/propertyStatus.json"), "utf-8"))
        let amenities = await fetch(process.env.CLIENT_URL + "propertyAttribute/amenity")
        const location = await getAllLocation()
        amenities = await amenities.json()
        console.log(location)
        res.render("admin/dashboard-submit-property.ejs", {
            success: true,
            message: "Success",
            data: {
                propertyType: propertyType,
                propertyStatus: propertyStatus,
                amenities: amenities.data,
                location:location.results
            }
        })
    } catch (error) {
        res.render("common/500.ejs", {
            success: false,
            message: "Internal Server Error",
            error: error.message || "Internal Server Error"
        })

    }
})





// router.use("/admin",adminRouter)












// router.get("/search", async (req, res) => {
//     try {
//         const [propertyTypeRes, amenityRes, propertyStatusRes] = await Promise.all([
//             fetch(process.env.CLIENT_URL + "propertyAttribute/propertyType"),
//             fetch(process.env.CLIENT_URL + "propertyAttribute/amenity"),
//             fetch(process.env.CLIENT_URL + "propertyAttribute/propertyStatus"),
//         ]);

//         if (!propertyTypeRes.ok || !amenityRes.ok || !propertyStatusRes.ok) {
//             throw new Error("Data not Fetched Successfully");
//         }

//         const [propertyType, amenity, propertyStatus] = await Promise.all([
//             propertyTypeRes.json(),
//             amenityRes.json(),
//             propertyStatusRes.json(),
//         ]);

//         res.render("filter-property1.ejs", {
//             success: true,
//             message: "Success: Data fetched",
//             data: {
//                 amenity: amenity.data,
//                 propertyType: propertyType.data,
//                 propertyStatus: propertyStatus.data,
//                 properties: [] // initially empty
//             }
//         });
//     } catch (error) {
//         console.log(error);
//         res.render("filter-property1.ejs", {
//             success: false,
//             message: "Failed: Internal Server Error",
//             error: error.message
//         });
//     }
// });


// router.get("/filter", async (req, res) => {
//     try {
//         // console.log(propertyType, propertyStatus, bedrooms, bathrooms, area, amenities, maxPrice, minPrice)
//         const { propertyType, propertyStatus, bedrooms, bathrooms, area, amenities, maxPrice, minPrice } = req.query || {};
//         if (!propertyType && !propertyStatus && !bedrooms && !bathrooms && !area && !amenities && !maxPrice && !minPrice) {
//             console.log("filters not found")
//             return res.json({
//                 success: true,
//                 queried: false,
//                 message: "Please Select any filter",
//             })
//         }

//         // --- Filter properties from your DB ---
//         let query = {};
//         if (propertyType) {
//             query.propertyType = propertyType;
//         }
//         if (propertyStatus) query.propertyStatus = propertyStatus;
//         if (bedrooms) query.bedrooms = bedrooms;
//         if (bathrooms) query.bathrooms = bathrooms;
//         if (area) {
//             const [min, max] = area.split("-").map(Number);
//             query.area = { $gte: min, $lte: max }
//         }; // example filter

//         // if (amenities && amenities.length) query.amenity = { $in: amenities };

//         console.log(query)
//         const filteredProperties = await Property.find(query);

//         console.log("filtered products", filteredProperties)
//         res.json({
//             success: true,
//             queried: true,
//             message: "Product fetched successfully",
//             data: {
//                 properties: filteredProperties
//             }
//         })
//     } catch (error) {
//         console.log("Error Found",error);
//         res.json({
//             success: false,
//             message: "Failed: Internal Server Error",
//             error: error.message || "internal Server Error"
//         });
//     }
// });

module.exports = router