import { DistanceCalculator } from "places-shared/geo";
import type { TrackBuilderScreenPoint } from './TrackBuilderDirectEndpoints';
import type { TrackBuilderCoordinate, TrackBuilderLinePosition, TrackBuilderSection } from 'places-utilities/core';

export function geographicDistanceMeters(a: TrackBuilderCoordinate, b: TrackBuilderCoordinate): number {
  return DistanceCalculator.haversineDistanceMeters(a[1], a[0], b[1], b[0]);
}

interface SectionContact {
  readonly section: TrackBuilderSection;
  readonly coordinate: TrackBuilderCoordinate;
}

export function insertBetweenSections(
  sections: readonly TrackBuilderSection[],
  additions: readonly TrackBuilderSection[],
  start?: SectionContact,
  end?: SectionContact,
) {
  if (!start || !end) return undefined;
  const left = sections.findIndex(section => section.id === start.section.id);
  const right = sections.findIndex(section => section.id === end.section.id);

  if (left < 0 || right !== left + 1) return undefined;
  const coordinates = sections[left].coordinates;
  const joinsLeft = geographicDistanceMeters(start.coordinate, coordinates[coordinates.length - 1]) <= 1;
  const joinsRight = geographicDistanceMeters(end.coordinate, sections[right].coordinates[0]) <= 1;

  if (!joinsLeft || !joinsRight) return undefined;
  const next = [...sections];

  next[right] = { ...sections[right], breakBefore: false };
  next.splice(right, 0, ...additions.map(section => ({ ...section, breakBefore: false })));

  return { sections: next, leftId: sections[left].id, rightId: sections[right].id };
}

export function sectionLogData(section: TrackBuilderSection): Record<string, unknown> {
  return {
    id: section.id,
    sourceFeatureKey: section.sourceFeatureKey,
    layerId: section.layerId,
    sourceLayer: section.sourceLayer,
    featureId: section.featureId,
    name: section.name,
    sourceProperties: section.sourceProperties,
    startPosition: section.startPosition,
    endPosition: section.endPosition,
    coordinates: section.coordinates,
    sourceCoordinates: section.sourceCoordinates,
    breakBefore: section.breakBefore,
  };
}

export function sectionLogSummary(section: TrackBuilderSection): Record<string, unknown> {
  return {
    id: section.id,
    sourceFeatureKey: section.sourceFeatureKey,
    layerId: section.layerId,
    sourceLayer: section.sourceLayer,
    featureId: section.featureId,
    name: section.name,
    startPosition: section.startPosition,
    endPosition: section.endPosition,
    coordinateCount: section.coordinates.length,
    sourceCoordinateCount: section.sourceCoordinates.length,
    breakBefore: section.breakBefore,
  };
}

export function interpolateLine(coordinates: readonly TrackBuilderCoordinate[], position: TrackBuilderLinePosition): TrackBuilderCoordinate {
  const index = Math.max(0, Math.min(coordinates.length - 2, position.segmentIndex));
  const a = coordinates[index];
  const b = coordinates[index + 1];

  return [a[0] + (b[0] - a[0]) * position.t, a[1] + (b[1] - a[1]) * position.t];
}

export function sliceLine(coordinates: readonly TrackBuilderCoordinate[], start: TrackBuilderLinePosition, end: TrackBuilderLinePosition): TrackBuilderCoordinate[] {
  if (comparePositions(start, end) > 0) return sliceLine(coordinates, end, start).reverse();
  const result: TrackBuilderCoordinate[] = [interpolateLine(coordinates, start)];

  for (let index = start.segmentIndex + 1; index <= end.segmentIndex; index++) {
    const coordinate = coordinates[index];
    const previous = result[result.length - 1];

    if (!coordinatesEqual(previous, coordinate)) result.push(coordinate);
  }

  const finalCoordinate = interpolateLine(coordinates, end);
  const previous = result[result.length - 1];

  if (!coordinatesEqual(previous, finalCoordinate)) result.push(finalCoordinate);

  return result;
}

export function comparePositions(a: TrackBuilderLinePosition, b: TrackBuilderLinePosition): number {
  return a.segmentIndex - b.segmentIndex || a.t - b.t;
}

export function positionsEqual(a: TrackBuilderLinePosition, b: TrackBuilderLinePosition): boolean {
  return Math.abs(positionOffset(a) - positionOffset(b)) < 1e-9;
}

export function coordinateDistanceSquared(a: TrackBuilderCoordinate, b: TrackBuilderCoordinate): number {
  return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
}

export function coordinatesEqual(a: TrackBuilderCoordinate, b: TrackBuilderCoordinate): boolean {
  return Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9;
}

export function positionOffset(position: TrackBuilderLinePosition): number {
  return position.segmentIndex + position.t;
}

export function projectSegment(anchor: TrackBuilderScreenPoint, points: readonly TrackBuilderScreenPoint[], index: number) {
  const a = points[index];
  const b = points[index + 1];
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const denominator = dx * dx + dy * dy;
  const t = denominator === 0 ? 0 : Math.max(0, Math.min(1, ((anchor[0] - a[0]) * dx + (anchor[1] - a[1]) * dy) / denominator));

  return {
    position: { segmentIndex: index, t },
    distance: Math.hypot(anchor[0] - (a[0] + t * dx), anchor[1] - (a[1] + t * dy)),
  };
}

export function closestLinePosition(anchor: TrackBuilderScreenPoint, points: readonly TrackBuilderScreenPoint[]) {
  let best = { position: { segmentIndex: 0, t: 0 }, distance: Number.POSITIVE_INFINITY };

  for (let index = 0; index < points.length - 1; index++) {
    const candidate = projectSegment(anchor, points, index);

    if (candidate.distance < best.distance) best = candidate;
  }

  return best;
}

export function offsetPosition(offset: number, coordinateCount: number): TrackBuilderLinePosition {
  const maximum = coordinateCount - 1;
  const clamped = Math.max(0, Math.min(maximum, offset));

  if (clamped >= maximum) return { segmentIndex: maximum - 1, t: 1 };
  const segmentIndex = Math.floor(clamped);

  return { segmentIndex, t: clamped - segmentIndex };
}

export function clampPositionToSection(position: TrackBuilderLinePosition, section: TrackBuilderSection): TrackBuilderLinePosition {
  const sourceCoordinates = section.sourceCoordinates;
  const start = section.startPosition ?? { segmentIndex: 0, t: 0 };
  const end = section.endPosition ?? { segmentIndex: sourceCoordinates.length - 2, t: 1 };
  const low = comparePositions(start, end) <= 0 ? start : end;
  const high = comparePositions(start, end) <= 0 ? end : start;

  if (comparePositions(position, low) < 0) return low;
  if (comparePositions(position, high) > 0) return high;

  return position;
}

export function projectedPositionOffset(points: readonly TrackBuilderScreenPoint[], offsets: readonly number[], position: TrackBuilderLinePosition): number {
  const index = Math.max(0, Math.min(points.length - 2, position.segmentIndex));
  const a = points[index];
  const b = points[index + 1];

  return offsets[index] + Math.hypot(b[0] - a[0], b[1] - a[1]) * position.t;
}
