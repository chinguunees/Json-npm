import chalk from "chalk";

console.log(chalk.blue("Hello world!"));

const args = process.argv;

const myName = args[2];

console.log(chalk.hex(`#fb8500`)(myName));
