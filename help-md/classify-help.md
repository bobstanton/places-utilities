---
id: classify-help
title: Places Classify Help
---

# Places classify help

Classify attempts to generate a descriptive name for a track ("Lake Scranton via Lake Scranton Trail") from the trails it follows and the map features near it.

## Basic usage

~~~places-classify
track: [[Lake Scranton Weekend Run]]
~~~

Omit `track` to use the current note.

## Settings

| Setting         | Description                                                                                                                                                                            | Examples                                                                        |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| track           | Wikilink to the track file                                                                                                                                                             | `[[Lake Scranton Weekend Run]]`<br>Omitted - the current note                   |
| matchProvider   | Track matching service for trail and road names                                                                                                                                        | {{dynamic:trackMatchProviderNames}}<br>Omitted - use the first available provider |
| costing         | Travel profile for track matching.                                                                                                                                                     | **pedestrian** - footpaths and sidewalks<br>`bicycle` - cycleways and roads open to bikes<br>`auto` - roads open to cars |
| radius          | Corridor distance for nearby feature discovery. Uses configured units (meters/feet)                                                                                                    | **100**                                                                         |
| features        | Features to consider when naming the track                                                                                                                                             | `water, island, peak`<br>Available - peak, water, waterfall, viewpoint, park, campground, store, restaurant, landmark, island<br>Omitted - include all kinds |
| height          | Height of the map                                                                                                                                                                      | **400px**                                                                       |
| width           | Total block width including the legend and information panel                                                                                                                           | **100%** - full note width<br>`100vw` - full window width                       |
| mapProvider     | Which map provider to use                                                                                                                                                              | `openfreemap`                                                                   |
| style           | Map style (provider-specific)                                                                                                                                                          | `streets`                                                                       |
| showMap         | Show the track map with candidate markers                                                                                                                                              | **true**                                                                        |
| queryParameters | UI controls that adjust the block without editing it; `queryParametersPosition`, `queryParametersLayout`, and `queryParametersCollapsed` place them. See `places-queryparameters-help` | `queryParameters:`<br>`  - name: limit`<br>`    type: int`<br>`    default: 10` |

## What each result comes from

1. **Route shape** is analyzed locally: loop, out and back, or point to point.
2. **Trails and roads** come from map-matching the whole track against OpenStreetMap via a track match provider, including how much of the track runs on each named way.
3. **Nearby features** (peaks, water, islands, viewpoints, parks, stores, ...) and **containing areas** (the lake, park, or island the track is *inside*) come from a single OpenStreetMap Overpass request combining a corridor query along the whole track with point-in-polygon (`is_in`) checks at the track's key points. Containment is detected from any point on a lake, not just near its label.
