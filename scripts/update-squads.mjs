import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const IMAGE_DIR = path.join(ROOT, 'public/images/squad');
const TEAMS = [
  { key: 'city', id: 8456, file: 'data/squad-city.json' },
  { key: 'united', id: 10260, file: 'data/squad-united.json' }
];
const PLAYER_IMAGE_BASE = 'https://images.fotmob.com/image_resources/playerimages';
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const FORCE_IMAGES = process.argv.includes('--force-images');

async function fetchText(url) {
  const res = await fetch(url, {
    redirect: 'follow',
    headers: { 'User-Agent': UA, Accept: 'text/html,application/xhtml+xml' }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.text();
}

function extractNextData(html) {
  const match = html.match(/<script[^>]*id="__NEXT_DATA__"[^>]*>/);
  if (!match) throw new Error('Could not find __NEXT_DATA__ in FotMob page');
  const start = match.index + match[0].length;
  const end = html.indexOf('</script>', start);
  if (end === -1) throw new Error('Malformed __NEXT_DATA__ script');
  return JSON.parse(html.slice(start, end));
}

function normaliseSeason(season) {
  if (!season) return '';
  const parts = String(season).split('/');
  if (parts.length !== 2) return String(season);
  const start = parts[0].trim();
  const end = parts[1].trim();
  return end.length === 4 ? `${start}/${end.slice(2)}` : `${start}/${end}`;
}

function mapMember(member) {
  return {
    id: Number(member.id),
    name: member.name || '',
    age: typeof member.age === 'number' ? member.age : null,
    country: member.cname || member.ccode || '',
    image: `${PLAYER_IMAGE_BASE}/${member.id}.png`
  };
}

async function fetchSquad(team) {
  const html = await fetchText(`https://www.fotmob.com/teams/${team.id}/squad`);
  const data = extractNextData(html);
  const fallback = data?.props?.pageProps?.fallback || {};
  const teamKey = Object.keys(fallback).find((key) => key.startsWith('team-'));
  const payload = teamKey ? fallback[teamKey] : null;
  if (!payload) throw new Error(`No team payload found for ${team.key} (${team.id})`);

  const rawGroups = payload?.squad?.squad || [];
  const coachGroup = rawGroups.find((group) => group.title === 'coach');
  const coachMember = coachGroup?.members?.[0];
  const groups = rawGroups
    .filter((group) => group.title !== 'coach')
    .map((group) => ({
      key: group.title,
      players: (group.members || []).map(mapMember)
    }))
    .filter((group) => group.players.length > 0);

  const details = payload.details || {};
  return {
    data: {
      source: `https://www.fotmob.com/teams/${team.id}/squad`,
      teamId: team.id,
      teamName: details.name || payload?.details?.name || team.key,
      season: normaliseSeason(details.latestSeason || ''),
      coach: coachMember ? mapMember(coachMember) : null,
      groups
    },
    members: [coachMember ? mapMember(coachMember) : null, ...groups.flatMap((g) => g.players)].filter(Boolean)
  };
}

async function downloadImages(members) {
  fs.mkdirSync(IMAGE_DIR, { recursive: true });
  const queue = [...new Map(members.map((m) => [m.image, m])).values()];
  let downloaded = 0;
  let skipped = 0;
  let failed = 0;

  async function worker() {
    while (queue.length) {
      const member = queue.shift();
      const file = path.join(IMAGE_DIR, `${member.id}.png`);
      if (!FORCE_IMAGES && fs.existsSync(file) && fs.statSync(file).size > 500) {
        skipped += 1;
        continue;
      }
      try {
        const res = await fetch(`${PLAYER_IMAGE_BASE}/${member.id}.png`, {
          headers: { 'User-Agent': UA, Referer: 'https://www.fotmob.com/' }
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buffer = Buffer.from(await res.arrayBuffer());
        if (buffer.length < 500) throw new Error(`suspiciously small image (${buffer.length} bytes)`);
        fs.writeFileSync(file, buffer);
        downloaded += 1;
      } catch (error) {
        failed += 1;
        console.warn(`  ! image failed for ${member.name} (${member.id}): ${error.message}`);
      }
    }
  }

  await Promise.all(Array.from({ length: 8 }, () => worker()));
  return { downloaded, skipped, failed };
}

function rewriteImagePaths(data) {
  const rewrite = (member) => {
    if (!member) return member;
    return { ...member, image: `/images/squad/${member.id}.png` };
  };
  return {
    ...data,
    coach: rewrite(data.coach),
    groups: data.groups.map((group) => ({
      ...group,
      players: group.players.map(rewrite)
    }))
  };
}

function pruneUnusedImages(referencedFiles) {
  let removed = 0;
  for (const file of fs.readdirSync(IMAGE_DIR)) {
    if (!referencedFiles.has(file)) {
      fs.unlinkSync(path.join(IMAGE_DIR, file));
      removed += 1;
    }
  }
  return removed;
}

async function main() {
  const results = await Promise.all(
    TEAMS.map(async (team) => {
      console.log(`Fetching ${team.key} squad from FotMob (team ${team.id})...`);
      const { data, members } = await fetchSquad(team);
      const images = await downloadImages(members);
      fs.writeFileSync(path.join(ROOT, team.file), JSON.stringify(rewriteImagePaths(data), null, 2) + '\n');
      const count = data.groups.reduce((sum, group) => sum + group.players.length, 0);
      console.log(
        `  ${data.teamName} ${data.season}: ${count} players, coach ${data.coach?.name || 'n/a'}; ` +
          `images ${images.downloaded} downloaded, ${images.skipped} skipped, ${images.failed} failed`
      );
      return { data, images };
    })
  );

  const usedFiles = new Set();
  for (const { data } of results) {
    const members = [data.coach, ...data.groups.flatMap((group) => group.players)].filter(Boolean);
    for (const member of members) usedFiles.add(`${member.id}.png`);
  }
  const removed = pruneUnusedImages(usedFiles);
  console.log(`Pruned ${removed} unused image${removed === 1 ? '' : 's'}. Done.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
