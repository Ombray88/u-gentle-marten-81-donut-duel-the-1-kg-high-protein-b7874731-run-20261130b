import fs from 'node:fs';

const RECIPE = `1KG HIGH-PROTEIN DONUTS (makes ~24)

DOUGH: 1000g high-protein flour, 11g instant yeast, 120g sugar, 12g salt, 2 eggs, 450ml warm milk, 80g soft butter, 1 tsp vanilla.

1. Mix flour, yeast, sugar, salt. Add milk, eggs, vanilla. Knead 8 min until smooth.
2. Add butter, knead 5 min until elastic and passes the windowpane test.
3. Proof 1 hour in a warm spot until doubled.
4. Roll 1.5cm thick, cut rings. Proof 30 min until puffy.
5. Fry at 175C, 90 sec per side, until deep golden. Drain on a rack.

GLAZES:
A) Classic: 200g powdered sugar + 3 tbsp milk + 1 tsp vanilla.
B) Chocolate: 150g dark chocolate + 50ml warm cream, top with sprinkles.

TIPS:
1. Keep oil at 175C: hotter burns the outside raw inside, cooler makes them greasy.
2. Never over-proof the second rise past 30 min or they collapse in the oil.
3. Fry 3-4 at a time and drain on a rack, not paper, so they stay crisp outside and soft inside.`;

fs.mkdirSync('/output', { recursive: true });

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Invalid recipe length: ${RECIPE.length} chars (must be between 1 and 1000)`);
}
console.log('Entry length: ' + RECIPE.length + ' chars');

fs.writeFileSync('/output/entry.txt', RECIPE, 'utf8');
