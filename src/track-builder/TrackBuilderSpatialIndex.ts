import { closestLinePosition, interpolateLine } from './TrackBuilderControllerSupport';
import type { TrackBuilderScreenPoint } from './TrackBuilderDirectEndpoints';
import type { TrackBuilderLinePosition } from 'places-utilities/core';
import { prioritizeTrackBuilderVertexPosition } from './TrackBuilderSelection';

export interface TrackBuilderCandidateBounds {
  readonly minX: number;
  readonly minY: number;
  readonly maxX: number;
  readonly maxY: number;
}

export interface TrackBuilderProjectedCandidate<TCandidate> {
  readonly candidate: TCandidate;
  readonly points: readonly TrackBuilderScreenPoint[];
  readonly bounds: TrackBuilderCandidateBounds;
}

export interface TrackBuilderCandidateIndex<TCandidate> {
  readonly candidates: readonly TrackBuilderProjectedCandidate<TCandidate>[];
  readonly cellSize: number;
  readonly cells: ReadonlyMap<string, readonly TrackBuilderProjectedCandidate<TCandidate>[]>;
}

export interface TrackBuilderProjectedMatch {
  readonly position: TrackBuilderLinePosition;
  readonly distance: number;
}

export function trackBuilderCandidateBounds(points: readonly TrackBuilderScreenPoint[]): TrackBuilderCandidateBounds {
  let minX = Number.POSITIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;

  for (const point of points) {
    minX = Math.min(minX, point[0]);
    minY = Math.min(minY, point[1]);
    maxX = Math.max(maxX, point[0]);
    maxY = Math.max(maxY, point[1]);
  }

  return { minX, minY, maxX, maxY };
}

export function createTrackBuilderCandidateIndex<TCandidate>(
  candidates: readonly TrackBuilderProjectedCandidate<TCandidate>[],
  radiusPixels: number,
  queryBounds?: TrackBuilderCandidateBounds,
): TrackBuilderCandidateIndex<TCandidate> {
  const cellSize = Math.max(64, radiusPixels * 2);
  const bounds = queryBounds ?? combinedBounds(candidates);
  const gridStartX = Math.floor((bounds.minX - radiusPixels) / cellSize);
  const gridStartY = Math.floor((bounds.minY - radiusPixels) / cellSize);
  const gridEndX = Math.floor((bounds.maxX + radiusPixels) / cellSize);
  const gridEndY = Math.floor((bounds.maxY + radiusPixels) / cellSize);
  const cells = new Map<string, TrackBuilderProjectedCandidate<TCandidate>[]>();

  for (const candidate of candidates) {
    const startX = Math.max(gridStartX, Math.floor((candidate.bounds.minX - radiusPixels) / cellSize));
    const startY = Math.max(gridStartY, Math.floor((candidate.bounds.minY - radiusPixels) / cellSize));
    const endX = Math.min(gridEndX, Math.floor((candidate.bounds.maxX + radiusPixels) / cellSize));
    const endY = Math.min(gridEndY, Math.floor((candidate.bounds.maxY + radiusPixels) / cellSize));

    if (startX > endX || startY > endY) continue;

    for (let x = startX; x <= endX; x++) {
      for (let y = startY; y <= endY; y++) {
        const key = `${x}:${y}`;
        const cell = cells.get(key);

        if (cell) cell.push(candidate);
        else cells.set(key, [candidate]);
      }
    }
  }

  return { candidates, cellSize, cells };
}

export function trackBuilderCandidatesAt<TCandidate>(index: TrackBuilderCandidateIndex<TCandidate>, point: TrackBuilderScreenPoint): readonly TrackBuilderProjectedCandidate<TCandidate>[] {
  return index.cells.get(`${Math.floor(point[0] / index.cellSize)}:${Math.floor(point[1] / index.cellSize)}`) ?? [];
}

export function closestTrackBuilderProjectedPosition(point: TrackBuilderScreenPoint, coordinates: readonly TrackBuilderScreenPoint[], vertexPriorityPixels = 4): TrackBuilderProjectedMatch {
  const best = closestLinePosition(point, coordinates);
  const position = prioritizeTrackBuilderVertexPosition(coordinates, best.position, vertexPriorityPixels);

  if (position.segmentIndex === best.position.segmentIndex && position.t === best.position.t) return best;
  const snapped = interpolateLine(coordinates, position);

  return { position, distance: Math.hypot(point[0] - snapped[0], point[1] - snapped[1]) };
}

function combinedBounds<TCandidate>(candidates: readonly TrackBuilderProjectedCandidate<TCandidate>[]): TrackBuilderCandidateBounds {
  if (candidates.length === 0) return { minX: 0, minY: 0, maxX: 0, maxY: 0 };

  return {
    minX: Math.min(...candidates.map(candidate => candidate.bounds.minX)),
    minY: Math.min(...candidates.map(candidate => candidate.bounds.minY)),
    maxX: Math.max(...candidates.map(candidate => candidate.bounds.maxX)),
    maxY: Math.max(...candidates.map(candidate => candidate.bounds.maxY)),
  };
}
