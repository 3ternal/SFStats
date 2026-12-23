import fs from "node:fs";

//read API key from txt file (not included in public repo)
const apiKey = fs.readFileSync("key.txt", "utf8").trim()

const testPlayerId = "2626960876"
const testReplayId = "PSR9VDYJN"
const myId = "1713300753"

const sfStatsUrl = new URL("https://sfstats.app/")
var playerOverviewUrl = new URL(`api/public/v1/players/${testPlayerId}/overview`, sfStatsUrl)
var playerCharactersUrl = new URL(`api/public/v1/players/${testPlayerId}/characters`, sfStatsUrl)
var playerMatchupsUrl = new URL(`api/public/v1/players/${testPlayerId}/matchups`, sfStatsUrl)
var playerActivityUrl = new URL(`api/public/v1/players/${testPlayerId}/activity`, sfStatsUrl)
var playerHabitsUrl = new URL(`api/public/v1/players/${testPlayerId}/habits`, sfStatsUrl)
var playerMatchesUrl = new URL(`api/public/v1/players/${testPlayerId}/matches`, sfStatsUrl)
var playerRatingsUrl = new URL(`api/public/v1/players/${testPlayerId}/ratings`, sfStatsUrl)

var replayOverviewUrl = new URL(`api/public/v1/replays/${testReplayId}/overview`, sfStatsUrl)
var replayDamageUrl = new URL(`api/public/v1/replays/${testReplayId}/damage`, sfStatsUrl)
var replayInputsUrl = new URL(`api/public/v1/replays/${testReplayId}/inputs`, sfStatsUrl)
var replayCombosUrl = new URL(`api/public/v1/replays/${testReplayId}/combos`, sfStatsUrl)

printReplayCombos();

//player overview
async function printPlayerOverviewInfo() {
	var overviewResponse = await getRequest(playerOverviewUrl);
	
	//user info
	console.log(`CFN username: ${overviewResponse.subjects[0].name}`);
	console.log(`CFN ID: ${overviewResponse.id}`);
	console.log(`Country: ${overviewResponse.tables[0].rows[0].homeName}`);
	console.log(`Platform: ${overviewResponse.tables[0].rows[0].platform}`);
	console.log(`Profile was last updated at ${overviewResponse.updatedAt}`);

	//gameplay info
	console.log(`Main character: ${overviewResponse.tables[0].rows[0].mainCharacter}`);
	console.log(`Win rate: ${overviewResponse.tables[1].rows[0].winRate}`);

	//total recorded games
	console.log(`Cumulative ${overviewResponse.tables[4].rows[0].mode} games: ${overviewResponse.tables[4].rows[0].games}`); //Ranked
	console.log(`Cumulative ${overviewResponse.tables[4].rows[1].mode} games: ${overviewResponse.tables[4].rows[1].games}`); //Casual
	console.log(`Cumulative ${overviewResponse.tables[4].rows[2].mode} games: ${overviewResponse.tables[4].rows[2].games}`); //Battle Hub
	console.log(`Cumulative ${overviewResponse.tables[4].rows[3].mode} games: ${overviewResponse.tables[4].rows[3].games}`); //Custom
}

//characters
async function printPlayerCharsInfo() {
	var charsResponse = await getRequest(playerCharactersUrl);
	
	//Current stats for all characters
	var charArray = charsResponse.tables[0].rows;
	charArray.forEach(characterData => {
		console.log(`Character name: ${characterData.character}`);
		console.log(`MR: ${characterData.mr}`);
		console.log(`League ID: ${characterData.leagueRank} (0 = Rookie 1, 36 = Master)`);
		console.log(`Master League ID: ${characterData.masterLeague}`);
		console.log("\n");
	});

	//win rates
	var winRateArray = charsResponse.tables[1].rows;
	winRateArray.forEach(characterData => {
		console.log(`Character name: ${characterData.character}`);
		console.log(`Win rate: ${characterData.winRate}`);
		console.log("\n");
	});

	//peak MR and LP
	var peakStatsArray = charsResponse.tables[3].rows;
	peakStatsArray.forEach(characterData => {
		console.log(`Character name: ${characterData.character}`);
		console.log(`Peak MR: ${characterData.peakMr}`);
		console.log(`Peak LP: ${characterData.peakLp}`);
		console.log("\n");
	});
}

//matchups
async function printPlayerMatchupsInfo() {
	var matchupsResponse = await getRequest(playerMatchupsUrl);
}

//activity
async function printPlayerActivityInfo() {
	var activityResponse = await getRequest(playerActivityUrl);

	//play time
	var gameModes = activityResponse.tables[0].rows;
	gameModes.forEach(mode => {
		var playTimeInSeconds = mode.seconds;
		console.log(`Play time in ${mode.name}: ${formatDuration(playTimeInSeconds)}`);
	});
}

function formatDuration(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  return [hours, minutes, secs]
    .map(n => String(n).padStart(2, "0"))
    .join(":");
}

//habits
async function printPlayerHabitsInfo() {
	var habitsResponse = await getRequest(playerHabitsUrl);

	var habits = habitsResponse.tables[0].rows;
	habits.forEach(habit => {
		console.log(`${habit.label}: ${habit.value}`);
	});
}

//matches
async function printPlayerMatchesInfo() {
	var matchesResponse = await getRequest(playerMatchesUrl);

	var matches = matchesResponse.tables[0].rows;

	while (matchesResponse.pagination.next != null) {
		//pause before attempting the pagination loop
		await new Promise(resolve => setTimeout(resolve, 2000));

		var currentPage = matchesResponse.pagination.page;
		var nextPageUrl = new URL(`?page=${currentPage + 1}`, playerMatchesUrl);

		matchesResponse = await getRequest(nextPageUrl);
		matches.push(...matchesResponse.tables[0].rows);
	}

	console.log(`Found ${matches.length} matches`);

	matches.forEach(match => {
		console.log(`Replay ID: ${match.replayId}`);
	});
}

//ratings
async function printPlayerRatingsInfo() {
	var ratingsResponse = await getRequest(playerRatingsUrl);
}

//replay overview
async function printReplayOverviewInfo() {
	var overviewResponse = await getRequest(replayOverviewUrl);

	console.log(`Played At: ${overviewResponse.tables[0].rows[0].playedAt}`);
	console.log(`Battle type: ${overviewResponse.tables[0].rows[0].battleType}`);
	console.log(`Home name: ${overviewResponse.tables[0].rows[0].homeName}`);
	console.log(`Home character: ${overviewResponse.tables[0].rows[0].homeCharacter}`);
	console.log(`Away name: ${overviewResponse.tables[0].rows[0].awayName}`);
	console.log(`Away character: ${overviewResponse.tables[0].rows[0].awayCharacter}`);
	console.log(`Winner name: ${overviewResponse.tables[0].rows[0].winnerName}`);
}

//damage
async function printReplayDamage() {
	var damageResponse = await getRequest(replayDamageUrl);
}

//inputs
async function printReplayInputs() {
	var inputsResponse = await getRequest(replayInputsUrl);
}

//combos
async function printReplayCombos() {
	var combosResponse = await getRequest(replayCombosUrl);

	var combos = combosResponse.tables[0].rows;
	combos.forEach(combo => {
		console.log(`Player ${combo.player} combo:\n${combo.notation}`);
		console.log(`${combo.hits} hits, ${combo.damage} damage\n`);
	});
}

async function getRequest(url) {
	//print the request URL (for debugging)
	console.log(url.href);

	const response = await fetch(url, {
		headers: {
		"X-SFStats-Api-Key": apiKey,
		},
	});

	if (!response.ok) {
		throw new Error(`GET request failed: ${response.status} ${response.statusText}`);
	}

	return response.json();
}