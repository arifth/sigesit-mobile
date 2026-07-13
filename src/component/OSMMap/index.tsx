import React from 'react';
import {StyleSheet, ViewStyle} from 'react-native';
import {WebView} from 'react-native-webview';

interface Coordinate {
  latitude: number;
  longitude: number;
}

interface OSMMapProps {
  origin: Coordinate;
  destination: Coordinate;
  routeCoords?: Coordinate[];
  style?: ViewStyle;
  zoom?: number;
}

const OSMMap: React.FC<OSMMapProps> = ({
  origin,
  destination,
  routeCoords = [],
  style,
  zoom = 13,
}) => {
  const centerLat = (origin.latitude + destination.latitude) / 2;
  const centerLng = (origin.longitude + destination.longitude) / 2;

  const routeJS = routeCoords.length > 0
    ? `var route = L.polyline([${routeCoords.map(c => `[${c.latitude},${c.longitude}]`).join(',')}], {color: '#2563EB', weight: 4}).addTo(map);`
    : '';

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    body { margin: 0; padding: 0; }
    #map { width: 100%; height: 100vh; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    var map = L.map('map').setView([${centerLat}, ${centerLng}], ${zoom});
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(map);

    // Origin marker (blue)
    L.circleMarker([${origin.latitude}, ${origin.longitude}], {
      radius: 10, fillColor: '#2563EB', fillOpacity: 1, color: '#fff', weight: 2
    }).addTo(map).bindPopup('Origin');

    // Destination marker (red)
    L.circleMarker([${destination.latitude}, ${destination.longitude}], {
      radius: 10, fillColor: '#EF4444', fillOpacity: 1, color: '#fff', weight: 2
    }).addTo(map).bindPopup('Destination');

    // Route polyline
    ${routeJS}

    // Fit bounds
    var bounds = L.latLngBounds([
      [${origin.latitude}, ${origin.longitude}],
      [${destination.latitude}, ${destination.longitude}]
    ]);
    map.fitBounds(bounds, {padding: [40, 40]});
  </script>
</body>
</html>`;

  return (
    <WebView
      source={{html}}
      style={[styles.map, style]}
      scrollEnabled={false}
      nestedScrollEnabled={false}
      javaScriptEnabled={true}
      domStorageEnabled={true}
    />
  );
};

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});

export default OSMMap;
