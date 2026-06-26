const axios = require("axios");

function buildPlace(location, country) {

    location = location.trim();
    country = country.trim();

    if (location.toLowerCase() === country.toLowerCase()) {
        return location;
    }

    return `${location}, ${country}`;
}

async function geocode(location, country) {

    const place = buildPlace(location, country);

    try {

        const response = await axios.get(
            "https://nominatim.openstreetmap.org/search",
            {
                params: {
                    q: place,
                    format: "jsonv2",
                    limit: 1,
                },
                headers: {
                    "User-Agent": "wanderlust-app",
                },
            }
        );

        return response.data;

    } catch (err) {
        console.log(err.message);
        return [];
    }
}

module.exports = geocode;