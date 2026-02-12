import { styleText } from 'node:util';

const oranges = ['orange', 'orange'];
const apples = ['just one apple'];

oranges.forEach(fruit => {
  console.count(fruit);
});
apples.forEach(fruit => {
  console.count(fruit);
});


console.countReset('orange');
oranges.forEach(fruit => {
  console.count(fruit);
});

console.log(
  styleText(['red'], 'This is red text ') +
    styleText(['green', 'bold'], 'and this is green bold text ') +
    'this is normal text'+
    styleText(['yellow', 'bold'], 'Success!')

);
