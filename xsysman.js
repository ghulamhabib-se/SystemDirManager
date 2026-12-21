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
  ChangeWorkingDirectory,
  ReadContentOfGivePath,
} from "./fsService.js";

import {
  GetCurrentUserInformation,
  CheckSystemUptime,
  GetCurrUsedMemery,
  GetHardDriveMemoryInformation,
  MonitorSystemResource,
  GetSystemArchitecture,
  GetNetworkInformation,
  LogALLPortsStats,
  GetCurrentProcessInformation,
} from "./sysMonitoringService.js";

// One readline interface for the entire application
const rl = readline.createInterface({
  input: stdin,
  output: stdout,
});

// ================= UI CONFIGURATION =================

const AppName = "NODE SYSTEM MANAGEMENT CONSOLE";

function DisplayHeader() {
  console.clear();

  console.log(
    chalk.cyan.bold("╔══════════════════════════════════════════════╗"),
  );
  console.log(
    chalk.cyan.bold("║") +
      chalk.bold.white(`       ${AppName}       `) +
      chalk.cyan.bold("║"),
  );
  console.log(
    chalk.cyan.bold("╚══════════════════════════════════════════════╝"),
  );

  console.log(chalk.gray("  Node.js File Management & System Monitoring"));
  console.log(chalk.gray("  ============================================\n"));
}

function DisplaySelectUILine(title = "SELECT AN OPTION") {
  console.log(
    chalk.yellow.bold(`\n┌── ${title} ──────────────────────────────┐`),
  );
}

function DisplayUiOptions(arr) {
  arr.forEach((opt, i) => {
    console.log(
      chalk.gray("│  ") +
        chalk.cyan.bold(`${i + 1}.`.padEnd(5)) +
        chalk.white(opt),
    );
  });

  console.log(chalk.gray("└──────────────────────────────────────────────┘"));
}

function DisplayFooter() {
  console.log(chalk.gray("\n=============================================="));
  console.log(chalk.gray("       Node System Management Console"));
  console.log(chalk.gray("==============================================\n"));
}

// ================= MENU OPTIONS =================

function GetMainOperations() {
  return ["File Management Service", "System Monitoring", "Exit Application"];
}

function GetUserConsoleOptions() {
  return [
    "Create Folder",
    "Create File",
    "Append Content To File",
    "Delete File",
    "List Directory Content",
    "Read File",
    "Check File Statistics",
    "Move To Directory(cd)",
    "Restart Menu",
    "Back To Main Menu",
    "Exit Application",
  ];
}

function GetUserConsoleMonitoringOption() {
  return [
    "Get System Information",
    "Get Current User",
    "Get CPU Architecture",
    "Get Network Information",
    "Get Current Running Processes",
    "Get Current Open Ports",
    "Monitor System",
    "Get System Uptime",
    "Monitor Network Traffic",
    "Back To Main Menu",
  ];
}

// ================= INPUT HANDLING =================

async function GetUserConsoleOutPut(consoleLine) {
  const ans = await rl.question(consoleLine);
  return ans.trim();
}

function GetFolerFilePathStr() {
  return chalk.yellow("\nEnter Folder/File Path > ");
}

async function GetUserSelectOptions(lineDisplay = "Enter Option > ") {
  const res = await GetUserConsoleOutPut(chalk.cyan(`\n${lineDisplay}`));

  console.log(chalk.gray(`Selected Option: ${res}`));

  return res;
}

async function GetInput(message) {
  return await GetUserConsoleOutPut(chalk.yellow(message));
}

// ================= DISPLAY MENUS =================

function DisplayConsoleUI() {
  DisplayHeader();
  DisplaySelectUILine("FILE MANAGEMENT");
  DisplayUiOptions(GetUserConsoleOptions());
  DisplayFooter();
}

function DisplaySystemMontiorUI() {
  DisplayHeader();
  DisplaySelectUILine("SYSTEM MONITORING");
  DisplayUiOptions(GetUserConsoleMonitoringOption());
  DisplayFooter();
}

function DisplayMainUIOption() {
  DisplayHeader();
  DisplaySelectUILine("MAIN MENU");
  DisplayUiOptions(GetMainOperations());
  DisplayFooter();
}

// ================= FILE OPERATIONS =================

async function HandleFileMangementOperations() {
  while (true) {
    DisplayConsoleUI();

    const res = await GetUserSelectOptions();

    try {
      switch (res) {
        // CREATE FOLDER
        case "1": {
          const folderPath = await GetInput("Enter Folder Path > ");

          await CreateFolder(folderPath);
          break;
        }

        // CREATE FILE
        case "2": {
          const fileName = await GetInput("Enter File Name/Path > ");

          const initialData = await GetInput("Enter Initial Data > ");

          await CreateNewFileInSystem(fileName, initialData);

          break;
        }

        // APPEND FILE CONTENT
        case "3": {
          const filePath = await GetInput("Enter File Path > ");

          const appendFileData = await GetInput("Enter Content To Append > ");

          await AppendNewContentToFile(filePath, appendFileData);

          break;
        }

        // DELETE FILE
        case "4": {
          const deletingFilePath = await GetInput("Enter File Path > ");

          await DeleteAFileFromSystem(deletingFilePath);

          break;
        }

        // LIST DIRECTORY
        case "5": {
          const listingContPath = await GetInput("Enter Directory Path > ");

          await ListContentOfGivenPath(listingContPath);

          break;
        }

        // READ FILE
        case "6": {
          const readFilePath = await GetInput("Enter File Path > ");

          await ReadContentOfGivePath(readFilePath);

          break;
        }

        // FILE STATISTICS
        case "7": {
          const statCheckFilePath = await GetInput("Enter File Path > ");

          const info = await CheckFileStatOfGive(statCheckFilePath);

          if (info) {
            console.log(info);
          }

          break;
        }

        // RESTART MENU
        case "8": {
          const changDirePath = await GetInput("Enter File Path > ");
          await ChangeWorkingDirectory(changDirePath);
          break;
        }
        case "9": {
          console.log(chalk.yellow("\nRestarting Menu..."));

          await new Promise((resolve) => setTimeout(resolve, 1000));

          continue;
        }
        // BACK
        case "10": {
          return;
        }

        // EXIT
        case "11": {
          console.log(chalk.green.bold("\nThank you for using Node System!"));

          process.exit(0);
        }

        default: {
          console.log(chalk.red.bold("\nInvalid Option! Select 1-10."));
        }
      }
    } catch (error) {
      console.log(chalk.red.bold("\nOperation Failed!"));

      console.log(chalk.red(error.message));
    }

    await GetUserConsoleOutPut(chalk.gray("\nPress Enter To Continue..."));
  }
}

// ================= SYSTEM MONITORING =================

async function HandleSystemMonitorOpertions() {
  while (true) {
    DisplaySystemMontiorUI();

    const res = await GetUserSelectOptions();

    try {
      switch (res) {
        case "1":
          await GetCurrentUserInformation();

          break;

        case "2":
          await GetCurrentUserInformation();

          break;

        case "3":
          GetSystemArchitecture();

          break;

        case "4":
          GetNetworkInformation();

          break;

        case "5":
          GetCurrentProcessInformation();

          break;

        case "6":
          await GetHardDriveMemoryInformation();

          break;

        case "7": {
          console.log(chalk.green("\nStarting System Resource Monitoring..."));

          const stopMonitoring = await MonitorSystemResource(3000);

          console.log(
            chalk.yellow("\nMonitoring started. Press Enter to stop."),
          );

          await GetUserConsoleOutPut("");

          if (stopMonitoring) {
            stopMonitoring();
          }

          break;
        }

        case "8":
          await CheckSystemUptime();

          break;

        case "9":
          await LogALLPortsStats();
          break;

        case "10":
          return;

        default:
          console.log(chalk.red("\nInvalid Option! Select 1-10."));
      }
    } catch (error) {
      console.log(chalk.red.bold("\nMonitoring Operation Failed!"));

      console.log(chalk.red(error.message));
    }

    await GetUserConsoleOutPut(chalk.gray("\nPress Enter To Continue..."));
  }
}

// ================= APPLICATION ENTRY POINT =================

async function RunConsoleApp() {
  try {
    while (true) {
      DisplayMainUIOption();

      const res = await GetUserSelectOptions();

      switch (res) {
        case "1":
          await HandleFileMangementOperations();
          break;

        case "2":
          await HandleSystemMonitorOpertions();
          break;

        case "3":
          console.log(
            chalk.green.bold("\nThank You! Shutting Down Application..."),
          );

          return;

        default:
          console.log(chalk.red.bold("\nInvalid Option! Select 1-3."));

          await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }
  } catch (error) {
    console.log(chalk.red(error.message));
  } finally {
    rl.close();
  }
}

await RunConsoleApp();
