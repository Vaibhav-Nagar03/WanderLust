window.addEventListener("load", () => {
    const mapDiv = document.getElementById("map");

    const coordinates = JSON.parse(mapDiv.dataset.coordinates);
    const listingLocation = mapDiv.dataset.location;
    const listingCountry = mapDiv.dataset.country;

    const map = L.map("map").setView(
        [coordinates[1], coordinates[0]],
        11
    );

    L.tileLayer( //openstreetmap
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
        }
    ).addTo(map);

    var redIcon = new L.Icon({
      iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });

    L.marker(
        [coordinates[1], coordinates[0]],
        { icon: redIcon }
    )
    .addTo(map)
    .bindPopup(`
        <b>${listingLocation}</b><br>
        ${listingCountry}
    `)
    .openPopup();
});