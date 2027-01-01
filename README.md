# Places - Utilities

Provider for [Places](https://community.obsidian.md/plugins/places), with track classification and naming, track building, and route playback.

This is not a stand-alone plugin, to use, install along side [Places](https://community.obsidian.md/plugins/places).

See the [sandbox](https://sandbox.places.md/) for interactive examples, configuration options, and usage details.

## Network requests

| Area                     | Request                                                     |
| ------------------------ | ----------------------------------------------------------- |
| Track classification     | Reads named OpenStreetMap features along and around a track |
| Track naming (way names) | Identifies the named ways a track follows                   |

Overpass requests go to `https://overpass-api.de/api/interpreter`, falling back to
`https://overpass.kumi.systems/api/interpreter`. The selected track-matching provider handles track requests. Its plugin lists the network requests.

## Background tasks

None.

## Dependencies

| Library                                                              | Purpose                                        |
| -------------------------------------------------------------------- | ---------------------------------------------- |
| [maplibre-gl](https://github.com/maplibre/maplibre-gl-js)            | GL map engine for the track-building tool      |
| [@types/geojson](https://github.com/DefinitelyTyped/DefinitelyTyped) | GeoJSON type definitions                       |
| [places-shared](https://github.com/bobstanton/places-shared)         | Shared map, overlay, routing, and utility code |
