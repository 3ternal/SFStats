const sfStatsUrl = "https://sfstats.app/"
const testPlayerId = "2626960876"
const testReplayId = "PSR9VDYJN"
const myId = "eternal-1713300753"

var playerOverviewUrl = `${sfStatsUrl}api/public/v1/players/${testPlayerId}/overview`
var replayOverviewUrl = `${sfStatsUrl}api/public/v1/replays/${testReplayId}/overview`

response = await getRequest(playerOverviewUrl);
console.log(response.id);

async function getRequest(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`GET request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}