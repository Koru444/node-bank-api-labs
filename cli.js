import { transactions } from "./data/transactions.js";
import { filterByCategory } from "./functions/search.js";
import { getBalance } from "./functions/balance.js";

// On garde seulement ce que l'utilisateur a tapé
const args = process.argv.slice(2);
const category = args[0];

if (!category) {
  // Cas 1 : aucune catégorie
  console.error("Usage : node cli.js <catégorie>");
  process.exitCode = 1;
} else {
  const results = filterByCategory(transactions, category);

  if (results.length === 0) {
    // Cas 2 : la catégorie n'existe pas
    console.error(`Aucune opération pour : ${category}`);
    process.exitCode = 1;
  } else {
    // Cas 3 : tout va bien
    for (const transaction of results) {
      console.log(`${transaction.label} : ${transaction.amount} €`);
    }
    console.log(`Total : ${getBalance(results)} €`);
  }
}