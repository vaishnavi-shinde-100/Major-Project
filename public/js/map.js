const mapDiv = document.getElementById("map");

if (mapDiv) {
    const location = mapDiv.dataset.location;
    const country = mapDiv.dataset.country;

    const query = `${location}, ${country}`;

    fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}`)
        .then(res => res.json())
        .then(data => {
            if (!data.length) return;

            const lat = data[0].lat;
            const lon = data[0].lon;

            const map = L.map("map").setView([lat, lon], 10);

            L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                attribution: "© OpenStreetMap"
            }).addTo(map);

            L.marker([lat, lon])
                .addTo(map)
                .bindPopup(`
                   <b><h7>${location}</h7></b>,
                   <h7>${country}</h7>
                `)

                .openPopup();
        })
        .catch(err => console.error(err));
}
