#!/usr/bin/env node
import * as readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import chalk from "chalk";
import {
  AppendNewContentToFile,
  CheckFileStatOfGive,
  CreateFolder,
  CreateNewFileInSystem,
  DeleteAFileFromSystem,
  ListContentOfGivenPath,
  ReadContentOfGivePath,
} from "./fsService.js";

function GetFolerFilePathStr() {
  return chalk.yellow("Enter Folder/File Path/Name : ");
}

function GetUserConsoleOptions() {
  return [
    "CreateFolder",
    "CreateFile",
    "AppendNewContentToFile",
    "DeleteFile",
    "ListContent",
    "ReadFile",
    "CheckFileStat",
    "Restart",
    "Exit",
  ];
}

async function GetUserConsoleOutPut(consoleLine) {
  const rl = readline.createInterface({
    input: stdin,
    output: stdout,
  });
  try {
    const ans = await rl.question(consoleLine);
    return ans.trim();
  } finally {
    rl.close();
  }
}

function DisplayConsoleUI() {
  const consoleOption = GetUserConsoleOptions();
  console.log(chalk.bold.underline.red("\nSelect an option:"));

  consoleOption.forEach((opt, i) => {
    console.log(`${chalk.cyan(i + 1)}. ${chalk.green(opt)}`);
  });
}

async function RunConsoleApp() {
  console.clear();
  while (true) {
    DisplayConsoleUI();
    const res = await GetUserConsoleOutPut(chalk.cyan("\nEnter value : "));
    console.log(chalk.gray(`You selected: ${res}\n`));

    try {
      switch (res) {
        case "1": {
          const folderPath = await GetUserConsoleOutPut(GetFolerFilePathStr());
          await CreateFolder(folderPath);
          break;
        }
        case "2": {
          const fileName = await GetUserConsoleOutPut(GetFolerFilePathStr());
          const intilaData = await GetUserConsoleOutPut(
            chalk.yellow("Enter Initial Data : "),
          );
          await CreateNewFileInSystem(fileName, intilaData);
          break;
        }
        case "3": {
          const filePath = await GetUserConsoleOutPut(GetFolerFilePathStr());
          const appendFileData = await GetUserConsoleOutPut(
            chalk.yellow("Enter Append Data : "),
          );
          await AppendNewContentToFile(filePath, appendFileData);
          break;
        }
        case "4": {
          const deletingFilePath = await GetUserConsoleOutPut(
            GetFolerFilePathStr(),
          );
          await DeleteAFileFromSystem(deletingFilePath);
          break;
        }
        case "5": {
          const listingContPath = await GetUserConsoleOutPut(
            GetFolerFilePathStr(),
          );
          await ListContentOfGivenPath(listingContPath);
          break;
        }
        case "6": {
          const readFilePath = await GetUserConsoleOutPut(
            GetFolerFilePathStr(),
          );
          await ReadContentOfGivePath(readFilePath);
          break;
        }
        case "7": {
          const statCheckFilePath = await GetUserConsoleOutPut(
            GetFolerFilePathStr(),
          );
          const info = await CheckFileStatOfGive(statCheckFilePath);
          break;
        }
        case "8": {
          console.log(chalk.yellow("Restarting ..................\n"));
          await new Promise((resolve) => setTimeout(resolve, 1000));
          console.clear();
          break;
        }
        case "9": {
          console.log(
            chalk.bold.green("Thank you! Shutting Down .................."),
          );
          return;
        }
        default:
          console.log(chalk.red("Enter Correct Options (1-9)"));
      }
    } catch {
      // Errors are already logged cleanly by fsService.js; keep the menu running
    }
  }
}

await RunConsoleApp();
