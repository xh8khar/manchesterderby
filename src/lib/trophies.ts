export type TrophyKind = 'league' | 'fa-cup' | 'league-cup' | 'europe' | 'super-cup' | 'world' | 'shield';

export interface Trophy {
  name: string;
  kind: TrophyKind;
  note?: string;
}

export interface TrophyYear {
  label: string;
  trophies: Trophy[];
}

export const TROPHIES: Record<'city' | 'united', TrophyYear[]> = {
  united: [
    { label: '1907–08', trophies: [{ name: 'Football League First Division', kind: 'league' }] },
    { label: '1908', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    { label: '1908–09', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] },
    { label: '1910–11', trophies: [{ name: 'Football League First Division', kind: 'league' }] },
    { label: '1911', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    { label: '1947–48', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] },
    { label: '1951–52', trophies: [{ name: 'Football League First Division', kind: 'league' }] },
    { label: '1952', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    { label: '1955–56', trophies: [{ name: 'Football League First Division', kind: 'league' }] },
    { label: '1956', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    { label: '1956–57', trophies: [{ name: 'Football League First Division', kind: 'league' }] },
    { label: '1957', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    { label: '1962–63', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] },
    { label: '1964–65', trophies: [{ name: 'Football League First Division', kind: 'league' }] },
    { label: '1965', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    { label: '1966–67', trophies: [{ name: 'Football League First Division', kind: 'league' }] },
    { label: '1967', trophies: [{ name: 'FA Charity Shield', kind: 'shield', note: 'Shared' }] },
    { label: '1967–68', trophies: [{ name: 'European Cup', kind: 'europe' }] },
    { label: '1976–77', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] },
    { label: '1977', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    { label: '1982–83', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] },
    { label: '1983', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    { label: '1984–85', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] },
    { label: '1989–90', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] },
    { label: '1990', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    { label: '1990–91', trophies: [{ name: "European Cup Winners' Cup", kind: 'europe' }] },
    { label: '1991', trophies: [{ name: 'European Super Cup', kind: 'super-cup' }] },
    { label: '1991–92', trophies: [{ name: 'Football League Cup', kind: 'league-cup' }] },
    { label: '1992–93', trophies: [{ name: 'Premier League', kind: 'league' }] },
    { label: '1993', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    {
      label: '1993–94',
      trophies: [
        { name: 'Premier League', kind: 'league' },
        { name: 'FA Cup', kind: 'fa-cup' }
      ]
    },
    { label: '1994', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    {
      label: '1995–96',
      trophies: [
        { name: 'Premier League', kind: 'league' },
        { name: 'FA Cup', kind: 'fa-cup' }
      ]
    },
    { label: '1996', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    { label: '1996–97', trophies: [{ name: 'Premier League', kind: 'league' }] },
    { label: '1997', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    {
      label: '1998–99',
      trophies: [
        { name: 'Premier League', kind: 'league' },
        { name: 'FA Cup', kind: 'fa-cup' },
        { name: 'UEFA Champions League', kind: 'europe' }
      ]
    },
    { label: '1999', trophies: [{ name: 'Intercontinental Cup', kind: 'world' }] },
    { label: '1999–2000', trophies: [{ name: 'Premier League', kind: 'league' }] },
    { label: '2000–01', trophies: [{ name: 'Premier League', kind: 'league' }] },
    { label: '2002–03', trophies: [{ name: 'Premier League', kind: 'league' }] },
    { label: '2003', trophies: [{ name: 'FA Community Shield', kind: 'shield' }] },
    { label: '2003–04', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] },
    { label: '2005–06', trophies: [{ name: 'Football League Cup', kind: 'league-cup' }] },
    { label: '2006–07', trophies: [{ name: 'Premier League', kind: 'league' }] },
    { label: '2007', trophies: [{ name: 'FA Community Shield', kind: 'shield' }] },
    {
      label: '2007–08',
      trophies: [
        { name: 'Premier League', kind: 'league' },
        { name: 'UEFA Champions League', kind: 'europe' }
      ]
    },
    {
      label: '2008',
      trophies: [
        { name: 'FA Community Shield', kind: 'shield' },
        { name: 'FIFA Club World Cup', kind: 'world' }
      ]
    },
    {
      label: '2008–09',
      trophies: [
        { name: 'Premier League', kind: 'league' },
        { name: 'Football League Cup', kind: 'league-cup' }
      ]
    },
    { label: '2009–10', trophies: [{ name: 'Football League Cup', kind: 'league-cup' }] },
    { label: '2010', trophies: [{ name: 'FA Community Shield', kind: 'shield' }] },
    { label: '2010–11', trophies: [{ name: 'Premier League', kind: 'league' }] },
    { label: '2011', trophies: [{ name: 'FA Community Shield', kind: 'shield' }] },
    { label: '2012–13', trophies: [{ name: 'Premier League', kind: 'league' }] },
    { label: '2013', trophies: [{ name: 'FA Community Shield', kind: 'shield' }] },
    { label: '2015–16', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] },
    { label: '2016', trophies: [{ name: 'FA Community Shield', kind: 'shield' }] },
    {
      label: '2016–17',
      trophies: [
        { name: 'Football League Cup', kind: 'league-cup' },
        { name: 'UEFA Europa League', kind: 'europe' }
      ]
    },
    { label: '2022–23', trophies: [{ name: 'Football League Cup', kind: 'league-cup' }] },
    { label: '2023–24', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] }
  ],
  city: [
    { label: '1903–04', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] },
    { label: '1933–34', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] },
    { label: '1936–37', trophies: [{ name: 'Football League First Division', kind: 'league' }] },
    { label: '1937', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    { label: '1955–56', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] },
    { label: '1967–68', trophies: [{ name: 'Football League First Division', kind: 'league' }] },
    { label: '1968', trophies: [{ name: 'FA Charity Shield', kind: 'shield' }] },
    { label: '1968–69', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] },
    {
      label: '1969–70',
      trophies: [
        { name: 'Football League Cup', kind: 'league-cup' },
        { name: "European Cup Winners' Cup", kind: 'europe' }
      ]
    },
    { label: '1972', trophies: [{ name: 'FA Charity Shield', kind: 'shield', note: 'Shared' }] },
    { label: '1975–76', trophies: [{ name: 'Football League Cup', kind: 'league-cup' }] },
    { label: '2010–11', trophies: [{ name: 'FA Cup', kind: 'fa-cup' }] },
    { label: '2011–12', trophies: [{ name: 'Premier League', kind: 'league' }] },
    { label: '2012', trophies: [{ name: 'FA Community Shield', kind: 'shield' }] },
    {
      label: '2013–14',
      trophies: [
        { name: 'Premier League', kind: 'league' },
        { name: 'Football League Cup', kind: 'league-cup' }
      ]
    },
    { label: '2015–16', trophies: [{ name: 'Football League Cup', kind: 'league-cup' }] },
    {
      label: '2017–18',
      trophies: [
        { name: 'Premier League', kind: 'league' },
        { name: 'Football League Cup', kind: 'league-cup' }
      ]
    },
    { label: '2018', trophies: [{ name: 'FA Community Shield', kind: 'shield' }] },
    {
      label: '2018–19',
      trophies: [
        { name: 'Premier League', kind: 'league' },
        { name: 'FA Cup', kind: 'fa-cup' },
        { name: 'Football League Cup', kind: 'league-cup' }
      ]
    },
    { label: '2019', trophies: [{ name: 'FA Community Shield', kind: 'shield' }] },
    { label: '2019–20', trophies: [{ name: 'Football League Cup', kind: 'league-cup' }] },
    {
      label: '2020–21',
      trophies: [
        { name: 'Premier League', kind: 'league' },
        { name: 'Football League Cup', kind: 'league-cup' }
      ]
    },
    { label: '2021–22', trophies: [{ name: 'Premier League', kind: 'league' }] },
    {
      label: '2022–23',
      trophies: [
        { name: 'Premier League', kind: 'league' },
        { name: 'FA Cup', kind: 'fa-cup' },
        { name: 'UEFA Champions League', kind: 'europe' }
      ]
    },
    {
      label: '2023',
      trophies: [
        { name: 'UEFA Super Cup', kind: 'super-cup' },
        { name: 'FIFA Club World Cup', kind: 'world' }
      ]
    },
    { label: '2023–24', trophies: [{ name: 'Premier League', kind: 'league' }] },
    { label: '2024', trophies: [{ name: 'FA Community Shield', kind: 'shield' }] }
  ]
};

export function trophySummary(team: 'city' | 'united') {
  const years = TROPHIES[team];
  const all = years.flatMap((year) => year.trophies);
  const major = all.filter((trophy) => trophy.kind !== 'shield');
  const shields = all.filter((trophy) => trophy.kind === 'shield');
  return { years: years.length, total: all.length, major: major.length, shields: shields.length };
}
