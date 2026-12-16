import { Recommender } from "../src/lib/recommender/rec_model";

const rec = new Recommender();
const faker = rec.create_faker();
const winner = rec.recommend(faker) ?? "no one";

console.log(faker);
console.log(rec.apply_rules(faker));
console.log(rec.valid_partners(faker));
console.log(rec.score(faker));
console.log(`${winner} wins!`);
