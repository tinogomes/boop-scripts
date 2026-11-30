/**
    {
        "api":1,
        "name":"Profit Orders to CSV",
        "description":"Converts Profit Orders to CSV",
        "author":"tinogomes",
        "icon":"Text",
        "tags":"convert,b3,profit,rico",
        "bias": -0.1
    }
**/

function main(input) {
  try {
    const lines = input.text.split('\n');

    lines.shift();

    const regexp = /^.*;(WIN...|WDO...);([VC]);[^;]+;([^ ]+) [^;]+;[^;]+;[^;]+;[^;]+;[^;]+;R\$ ([^;]+);(\d+);.*/;
    const result = [];

    for (const line of lines) {
      if (!/;Executada;/.test(line)) continue;

      const match = line.match(regexp);
      if (!match) continue;

      result.push(`${match[3]}\t${match[1]}\t${match[2]}\t${match[5]}\t${match[4]}\t0\tRico`);
    }

    input.text = result.join('\n');
  }
  catch (err) {
    input.postError(err);
  }
}
