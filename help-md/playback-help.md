---
id: playback-help
title: Route playback
---

# Route playback

Playback moves a position marker along the route while a camera follows behind.

## Basic usage

~~~places
height: 500px
pitch: true
tools:
  playback:
    track: "[[Lake Scranton Weekend Run]]"
    duration: 60s
    loop: true
    camera: follow
    pitch: 65
    zoom: 16
    lookAhead: 40
    cameraSmoothing: 0.35
~~~

## Settings

| Setting         | Description                                                                                                  | Examples                        |
| --------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------- |
| track           | Track note or file to play on the map                                                                        | `[[Lake Scranton Weekend Run]]`<br>Omitted - click a trail on the map to select it |
| duration        | Time for one complete playback. Complete track-point timestamps preserve relative pace within this duration. | **60s**                         |
| loop            | Restart at the beginning after reaching the end.                                                             | **false**                       |
| autoplay        | Start when the map is ready.                                                                                 | **false**                       |
| camera          | Camera movement during playback                                                                              | **follow** - move and rotate with the track<br>`none` - move only the marker |
| pitch           | Follow-camera pitch from 0 to 85 degrees.                                                                    | **60**, 45                      |
| zoom            | Fixed follow-camera zoom from 0 to 24                                                                        | 14, 16<br>Omitted - the current zoom |
| lookAhead       | Meters ahead used to calculate a smoother route bearing.                                                     | **40**, 100                     |
| cameraSmoothing | Follow-camera damping in seconds. More damping increases lag                                                 | **0.35**, 0 (off)               |
| showPosition    | Show the moving position marker.                                                                             | **true**                        |
| showRoute       | Draw the playback route even when the map query does not include its note.                                   | **true**                        |
| draggable       | Drag the playback position marker to scrub through the route.                                                | **true**                        |
| showProgress    | Highlight the completed portion of the route.                                                                | **true**                        |
