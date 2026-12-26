import { isModernArchive } from './derby';
import { ALL_TIME_HEAD_TO_HEAD } from './records-types';
import { computeArchiveStats } from './records-stats';
import { buildRecordPagesPartOne } from './records-pages-part1';
import { buildRecordPagesPartTwo } from './records-pages-part2';
import type { Match } from './types';
import type { ArchiveStats, RecordPage } from './records-types';

export { ALL_TIME_HEAD_TO_HEAD };
export type { ArchiveStats, RecordPage };

export function buildRecordPages(derbies: Match[]): RecordPage[] {
  const stats = computeArchiveStats(derbies);
  const modernStats = computeArchiveStats(derbies.filter(isModernArchive));
  return [...buildRecordPagesPartOne(stats, modernStats), ...buildRecordPagesPartTwo(stats, modernStats)];
}

export function getArchiveStats(derbies: Match[]): ArchiveStats {
  return computeArchiveStats(derbies);
}
