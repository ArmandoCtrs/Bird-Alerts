import axios from 'axios';

//returns array of JSON data representing observations
//each observation contains a bird common name, a location name, and a data
export default async function getObservations(targets, locations) {
    const observations = [];
    const targetCodes = new Set(
        targets.map((target) => target.trim()).filter(Boolean)
    );

    for (const location of locations.map((item) => item.trim()).filter(Boolean)) {
        try {
            const response = await axios.get(
                `https://api.ebird.org/v2/data/obs/${location}/recent`,
                {
                    headers: {
                        "X-eBirdApiToken": process.env.EBIRD_API_KEY
                    },
                    params: {
                        back: 1
                    }
                }
            );

            for (const bird of response.data) {
                if (targetCodes.has(bird.speciesCode)) {
                    observations.push({
                        bird: bird.comName,
                        location: bird.locName,
                        date: bird.obsDt
                    });
                }
            }
        } catch (error) {
            console.error(
                `Error checking location ${location}:`,
                error.response?.status || error.message
            );
        }
    }

    return observations;
}
