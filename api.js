
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const apikey = process.env.apikey;
const url = "https://places.googleapis.com/v1/places:searchNearby";

async function call_places_api(){
    console.log("api key : " , apikey);

    const result = await axios.post(url, 
        {
            "maxResultCount" : 5,
            "includedTypes" : ["restaurant"],
            "excludedTypes": [],
            "locationRestriction": {
                "circle": {
                "center": {
                    "latitude": 18.559448,
                    "longitude": 73.951467},
                "radius": 500.0
                }
            }
        }, 
        {
            headers :{
                "Content-Type": "application/json",
                "X-Goog-Api-Key" : apikey,
                "X-Goog-FieldMask" : ["places.displayName", "places.types" , "places.formattedAddress", "places.websiteUri", "places.businessStatus","places.openingDate", "places.internationalPhoneNumber",
"places.nationalPhoneNumber"]
            }
        });

    const places = result.data.places;
    
    // console.log(places);
    places.forEach(place => {
        console.log(place)
    });
}

call_places_api();