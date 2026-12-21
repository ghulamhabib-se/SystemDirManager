// #!/usr/bin/env node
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
  return chalk.yellow("Enter Folder/File Path/Name > ");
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
function GetUserConsoleMonitoringOption() {
  return [
    "Get System Info",
    "Get Current User",
    "Get CPU Architecture",
    "Get Network Info",
    "Get Current Running Process",
    "Get Current Open Port",
    "Get Notified on Specific port",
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
function DisplaySelectUILine() {
  console.log(chalk.bold.underline.red("\nSelect an option:"));
}
function DisplayUiOptions(arr) {
  arr.forEach((opt, i) => {
    console.log(`${chalk.cyan(i + 1)}. ${chalk.green(opt)}`);
  });
}
function DisplayConsoleUI() {
  const consoleOption = GetUserConsoleOptions();
  DisplaySelectUILine();
  DisplayUiOptions(consoleOption);
}
function DisplaySystemMontiorUI() {
  const sysMonitorOptions = GetUserConsoleMonitoringOption();
  DisplaySelectUILine();
  DisplayUiOptions(sysMonitorOptions);
}
async function GetUserSelectOptions(lineDisplay)
{
  const res = await GetUserConsoleOutPut(chalk.cyan(`\n${lineDisplay}`));
  console.log(chalk.gray(`You selected >${res}\n`));
}
async function HandleFileMangementOperations() {
  while (true) {
    DisplayConsoleUI();
    const res=await GetUserSelectOptions("Enter value >");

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
            chalk.yellow("Enter Initial Data > "),
          );
          await CreateNewFileInSystem(fileName, intilaData);
          break;
        }
        case "3": {
          const filePath = await GetUserConsoleOutPut(GetFolerFilePathStr());
          const appendFileData = await GetUserConsoleOutPut(
            chalk.yellow("Enter Append Data > "),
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
        console.log(chalk.underline(chalk.red("Enter Correct options")))
    }
  }
}
async function HandleSystemMonitorOpertions()
{
  while(true)
  {

  }
}
async function RunConsoleApp() {
  console.clear();
  await HandleFileMangementOperations();
}

await RunConsoleApp();
