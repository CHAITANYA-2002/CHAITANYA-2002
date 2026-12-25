// Reads the live numbers from GitHub's own API.
const API = 'https://api.github.com/graphql';

async function ask(query, variables, token) {
  const response = await fetch(API, {
    method: 'POST',
    headers: { authorization: `bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  const { data, errors } = await response.json();
  if (errors) throw new Error(`GitHub refused the query: ${errors.map((e) => e.message).join('; ')}`);
  if (!data?.user) throw new Error('GitHub did not return the user');
  return data.user;
}

const CALENDAR = 'contributionCalendar{totalContributions weeks{contributionDays{date contributionCount weekday}}}';

const PROFILE = `query($login:String!){user(login:$login){createdAt
  pullRequests{totalCount} merged:pullRequests(states:MERGED){totalCount}
  contributionsCollection{totalCommitContributions ${CALENDAR}}
  repositories(first:100,ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC){nodes{languages(first:20,orderBy:{field:SIZE,direction:DESC}){edges{size node{name color}}}}}}}`;

const YEAR = `query($login:String!,$from:DateTime!,$to:DateTime!){user(login:$login){contributionsCollection(from:$from,to:$to){${CALENDAR}}}}`;

function topLanguages(repositories) {
  const edges = repositories.flatMap((r) => r.languages.edges);
  const sizes = edges.reduce((map, { size, node }) => new Map(map).set(node.name, { name: node.name, color: node.color ?? '#8B949E', size: (map.get(node.name)?.size ?? 0) + size }), new Map());
  const sorted = [...sizes.values()].sort((a, b) => b.size - a.size).slice(0, 6);
  const sum = sorted.reduce((total, l) => total + l.size, 0);
  return sorted.map((l) => ({ ...l, share: (l.size / sum) * 100 }));
}

export async function readProfile(login, token, now = new Date()) {
  const user = await ask(PROFILE, { login }, token);
  const first = Number(user.createdAt.slice(0, 4));
  const years = Array.from({ length: now.getUTCFullYear() - first + 1 }, (_, i) => first + i);
  const perYear = await Promise.all(years.map((y) => ask(YEAR, { login, from: `${y}-01-01T00:00:00Z`, to: `${y}-12-31T23:59:59Z` }, token)));
  const days = perYear
    .flatMap((u) => u.contributionsCollection.contributionCalendar.weeks.flatMap((w) => w.contributionDays))
    .map((d) => ({ date: d.date, count: d.contributionCount }))
    .sort((a, b) => a.date.localeCompare(b.date));
  const collection = user.contributionsCollection;
  return {
    calendar: collection.contributionCalendar,
    commits: collection.totalCommitContributions,
    pullRequests: user.pullRequests.totalCount,
    merged: user.merged.totalCount,
    languages: topLanguages(user.repositories.nodes),
    days,
  };
}
