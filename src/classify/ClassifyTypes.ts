export const CANDIDATE_KINDS = ['peak', 'water', 'waterfall', 'viewpoint', 'park', 'campground', 'store', 'restaurant', 'landmark', 'island'] as const;

export type CandidateKind = typeof CANDIDATE_KINDS[number];

// A named feature near (or containing) the track that can contribute to its name.
export interface FeatureCandidate {
  // OSM type/id; keys persisted checkbox state across re-renders.
  id: string;
  name: string;
  kind: CandidateKind;
  icon: string;
  latitude: number;
  longitude: number;
  // Approximate distance from the track in meters; 0 when the feature contains the track.
  distanceMeters: number;
  // True when the track runs inside this feature's polygon (lake, park, reserve).
  containsTrack: boolean;
  // Where along the track (0-1) this feature sits (nearest track point).
  trackFraction: number;
}

export type DiscoveredFeature = Omit<FeatureCandidate, 'icon'>;
