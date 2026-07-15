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
    ? `
    // Outline putih di bawah garis rute (efek khas Google Maps)
    L.polyline([${routeCoords.map(c => `[${c.latitude},${c.longitude}]`).join(',')}], {
      color: '#ffffff', weight: 8, opacity: 1, lineCap: 'round', lineJoin: 'round'
    }).addTo(map);
    var route = L.polyline([${routeCoords.map(c => `[${c.latitude},${c.longitude}]`).join(',')}], {
      color: '#4285F4', weight: 5, opacity: 1, lineCap: 'round', lineJoin: 'round'
    }).addTo(map);`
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
    #map { width: 100%; height: 100vh; background: #e9edf1; }
    .leaflet-control-attribution { font-size: 9px; }
    .pin-label {
      background: #fff; padding: 3px 8px; border-radius: 6px;
      font-family: -apple-system, Arial, sans-serif; font-size: 12px; font-weight: 600;
      color: #202124; box-shadow: 0 1px 4px rgba(0,0,0,0.3); white-space: nowrap;
    }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    var map = L.map('map', { zoomControl: true, attributionControl: true })
      .setView([${centerLat}, ${centerLng}], ${zoom});

    // Basemap gaya Google Maps: bersih, soft, jalan terlihat jelas
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap contributors © CARTO',
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(map);

    // Origin marker (pin biru ala Google Maps)
    var originIcon = L.divIcon({
      className: '',
      html: '<div style="width:20px;height:20px;border-radius:50%;background:#4285F4;border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,0.4);"></div>',
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });
    L.marker([${origin.latitude}, ${origin.longitude}], { icon: originIcon })
      .addTo(map).bindPopup('Origin');

    // Destination marker (pin merah ala Google Maps, bentuk tetesan)
    var destIcon = L.divIcon({
      className: '',
      html: '<div style="width:26px;height:26px;background:#EA4335;border:3px solid #fff;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 1px 4px rgba(0,0,0,0.4);"></div>',
      iconSize: [26, 26],
      iconAnchor: [13, 26]
    });
    L.marker([${destination.latitude}, ${destination.longitude}], { icon: destIcon })
      .addTo(map).bindPopup('Destination');

    // Route polyline (dengan efek outline putih)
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
