First, create an API key on your [profile page](https://sfstats.app/account).

For all code samples, replace `playerCfnId` with the player's CFN ID (`int`), and replace `apiKey` with the key you retrieved from your SF6 Stats profile (`string`).

##Get player overview
```javascript
const url = new URL(`https://sfstats.app/api/public/v1/players/${playerCfnId}/overview`)
const response = await fetch(url, {
	headers: {
	"X-SFStats-Api-Key": apiKey,
	},
});
```

##Get basic info about player
Once you've obtained the player overview JSON, you can retrieve various information about the player.

```javascript
console.log(`CFN username: ${response.subjects[0].name}`);
console.log(`CFN ID: ${response.id}`);
console.log(`Profile was last updated at ${response.updatedAt}`);
console.log(`Number of stored matches: ${response.coverage.storedMatches}`);

console.log(`Main character: ${response.tables[0].rows[0].mainCharacter}`);
```