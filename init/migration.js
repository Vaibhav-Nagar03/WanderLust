const mongoose = require("mongoose");
const Listing = require("../models/listing");
const geocode = require("../utils/geocoder");

function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

mongoose.connect("mongodb://127.0.0.1:27017/wanderlust")
.then(async () => {

    const listings = await Listing.find({});

    for (let listing of listings) {

        if (
            !listing.geometry ||
            !listing.geometry.coordinates ||
            (
                listing.geometry.coordinates[0] === 0 &&
                listing.geometry.coordinates[1] === 0
            )
        ) {
            try {
                const geoData = await geocode(
                    listing.location,
                    listing.country
                );
    
                if (geoData.length > 0) {
    
                    listing.geometry = {
                        type: "Point",
                        coordinates: [
                            parseFloat(geoData[0].lon),
                            parseFloat(geoData[0].lat),
                        ],
                    };
    
                    await listing.save();
    
                    console.log("✔ Updated:", listing.title);
                }
            } catch(err) {
                console.log("❌ Failed!:", listing.title);
                console.log(err.message);
            } 
        }

        await delay(1000);
    }

    console.log("Migration Complete");
    await mongoose.connection.close();
});