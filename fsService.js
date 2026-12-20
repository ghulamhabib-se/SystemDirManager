import chalk from "chalk";
import * as fs from "node:fs/promises";

function PrintFileManageOptionSuccessMessage(message) {
  return "✅ " + message;
}

function printFileMangementError(message) {
  return "❌ " + message;
}

export async function CreateFolder(path) {
  try {
    await fs.mkdir(path, { recursive: true });
    console.log(
      chalk.blue(
        PrintFileManageOptionSuccessMessage("Folder Created Successfully"),
      ),
    );
  } catch (err) {
    console.log(
      chalk.red(printFileMangementError(`Not Permitted: ${err.message}`)),
    );
    throw err;
  }
}

export async function CreateNewFileInSystem(path, initData = "") {
  try {
    await fs.writeFile(path, initData);
    console.log(
      chalk.green(
        PrintFileManageOptionSuccessMessage("File Created Successfully"),
      ),
    );
  } catch (err) {
    console.log(
      chalk.red(
        printFileMangementError(`Failed to create file: ${err.message}`),
      ),
    );
    throw err;
  }
}

export async function AppendNewContentToFile(path, newContent) {
  try {
    await fs.appendFile(path, "\n" + newContent);
    console.log(
      chalk.green(
        PrintFileManageOptionSuccessMessage("Successfully Updated the file"),
      ),
    );
  } catch (err) {
    console.log(
      chalk.red(
        printFileMangementError(`Failed to update file: ${err.message}`),
      ),
    );
    throw err;
  }
}

export async function DeleteAFileFromSystem(path) {
  try {
    await fs.rm(path, { recursive: true, force: true });
    console.log(
      chalk.green(
        PrintFileManageOptionSuccessMessage("File Deleted from System"),
      ),
    );
  } catch (err) {
    console.log(
      chalk.red(printFileMangementError(`Failed to delete: ${err.message}`)),
    );
    throw err;
  }
}

export async function ListContentOfGivenPath(folderPath) {
  try {
    const items = await fs.readdir(folderPath, { withFileTypes: true });

    console.log(chalk.cyan("==========================="));
    if (items.length === 0) {
      console.log(chalk.yellow("Folder is empty."));
    } else {
      items.forEach((item) => {
        const label = item.isDirectory()
          ? chalk.blue(`📂  ${item.name}`)
          : chalk.green(`📄  ${item.name}`);
        console.log(label);
      });
    }
    console.log(chalk.cyan("==========================="));
  } catch (err) {
    console.log(
      chalk.red(
        printFileMangementError(
          `Error reading path "${folderPath}": ${err.message}`,
        ),
      ),
    );
    throw err;
  }
}

export async function ReadContentOfGivePath(filePath) {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    console.log(chalk.cyan("==========================="));
    console.log(chalk.bold.cyan(`Content of ${filePath}:`));
    console.log(data);
    console.log(chalk.cyan("==========================="));
    return data;
  } catch (err) {
    console.log(
      chalk.red(
        printFileMangementError(
          `Error reading file "${filePath}": ${err.message}`,
        ),
      ),
    );
    throw err;
  }
}

export async function CheckFileStatOfGive(targetPath) {
  try {
    const stat = await fs.stat(targetPath);

    const info = {
      Type: stat.isDirectory() ? "Directory" : "File",
      Size: `${(stat.size / 1024).toFixed(2)} KB`,
      Created: stat.birthtime.toLocaleString(),
      Modified: stat.mtime.toLocaleString(),
      Mode: (stat.mode & 0o777).toString(8),
    };

    console.log(chalk.cyan("==========================="));
    console.log(chalk.bold.cyan(`Stats for: ${targetPath}`));
    console.table(info);
    console.log(chalk.cyan("==========================="));

    return info;
  } catch (err) {
    console.log(
      chalk.red(
        printFileMangementError(
          `Error getting stats for "${targetPath}": ${err.message}`,
        ),
      ),
    );
    throw err;
  }
}
