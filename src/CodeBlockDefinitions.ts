import { defaultExample } from "places-shared/services";
import { CodeBlockDefinition, CodeBlockHighlightConfig } from "places-shared/obsidian/services";

export const ALL_CODE_BLOCK_DEFINITIONS: CodeBlockDefinition[] = [
  {
    type: "places-playback-help",
    description: "Playback controls and camera settings for a track.",
    parameters: []
  },
  {
    type: "places-classify",
    description: "Suggest a name for a track from the trails it follows and the map features near it.",
    parameters: [
      { name: "track", description: "Path to scan for road and trail names", values: "[[Lake Scranton Weekend Run]]" },
      { name: "matchProvider", description: "Matching service for trail and road names", values: { provider: "trackMatch" } },
      { name: "costing", description: "Travel profile for track matching", values: { choices: ["pedestrian", "bicycle", "auto"], default: "pedestrian" } },
      { name: "radius", description: "Corridor distance for nearby feature discovery (m/ft)", values: { examples: ["100", "50", "200"], default: "100" } },
      { name: "features", description: "Feature types to consider when naming the track", values: { examples: ["peak", "water", "waterfall", "viewpoint", "park", "campground", "store", "restaurant", "landmark", "island"] } },
      { name: "height", description: "Vertical space reserved for the block in CSS units", values: defaultExample("400px") },
      { name: "width", description: "Horizontal space reserved for the block in CSS units", values: defaultExample("100%") },
      { name: "mapProvider", description: "Source of the base map", values: { provider: "map" } },
      { name: "style", description: "Base map theme from the selected provider", values: "streets" },
      { name: "showMap", description: "Show the track map with candidate markers", values: { choices: ["true", "false"], default: "true" } }
    ]
  }
];

export const ALL_HIGHLIGHT_CONFIGS: CodeBlockHighlightConfig[] = [
  {
    blockType: 'places',
    validKeys: ['trackbuilder', 'playback', 'track', 'duration', 'loop', 'autoplay', 'camera', 'pitch', 'zoom', 'lookAhead', 'cameraSmoothing', 'showPosition', 'showRoute', 'draggable', 'showProgress'],
    rootKeys: [],
    knownValues: {
      loop: ['true', 'false'],
      autoplay: ['true', 'false'],
      camera: ['follow', 'none'],
      showPosition: ['true', 'false'],
      showRoute: ['true', 'false'],
    },
    nestedKeys: {
      tools: [
        { name: 'trackbuilder', description: 'Edit tracks on the map' },
        { name: 'playback', description: 'Play a route on the map' },
      ],
      trackbuilder: [
        { name: 'id', description: 'Session identity for the draft' },
        { name: 'name', description: 'Track name and exported GPX filename' },
        { name: 'tracks', description: 'Track notes or files to load in order' },
        { name: 'snapRadiusMeters', description: "Initial snapping radius in meters" },
        { name: 'respectGradeSeparation', description: 'Keep bridges, tunnels, layers, and levels separate' },
        { name: 'selectableLayers', description: 'Rendered layer IDs or source-layer names that can be selected' },
      ],
      playback: [
        { name: 'track', description: 'Track note or file to play on the map' },
        { name: 'duration', description: 'Playback duration; complete point timestamps preserve relative pace' },
        { name: 'loop', description: 'Restart automatically at the end' },
        { name: 'autoplay', description: 'Begin playback when the map is ready' },
        { name: 'camera', description: 'Camera behavior during playback', defaultValue: 'follow' },
        { name: 'pitch', description: 'Follow-camera pitch from 0 to 85 degrees' },
        { name: 'zoom', description: 'Optional fixed follow-camera zoom' },
        { name: 'lookAhead', description: 'Bearing look-ahead distance in meters' },
        { name: 'cameraSmoothing', description: 'Follow-camera damping in seconds (0 to 3)' },
        { name: 'showPosition', description: 'Show the moving route-position marker' },
        { name: 'showRoute', description: 'Draw the playback route on the map' },
        { name: 'draggable', description: 'Drag the position marker to scrub the route' },
        { name: 'showProgress', description: 'Highlight the completed portion of the route' },
      ],
    },
  },
  {
    blockType: 'places-playback-help',
    validKeys: []
  },
  {
    blockType: 'places-classify',
    valueDetails: {
      features: {
        peak: 'Mountain summits',
        water: 'Lakes and other bodies of water',
        waterfall: 'Drops along rivers and streams',
        viewpoint: 'Scenic overlooks',
        park: 'Public recreation areas',
        campground: 'Sites for overnight camping',
        store: 'Shops along the route',
        restaurant: 'Places to stop for a meal',
        landmark: 'Notable sites along the route',
        island: 'Land surrounded by water',
      },
    },
    validKeys: ['track', 'matchProvider', 'costing', 'radius', 'features', 'height', 'width', 'mapProvider', 'style', 'showMap', 'queryParameters'],
    knownValues: {
      type: ['string', 'enum'],
      control: ['text', 'combobox', 'dropdown', 'custom'],
    },
  }
];
