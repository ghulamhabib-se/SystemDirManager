import * as  fsPromises from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import chalk from "chalk";
const execFileAsync = promisify(execFile);
// ==========================================
// HELPER FUNCTIONS
// ==========================================

function RoundMathValues(value) {
  return Math.round(value);
}

function GetMemInByte(mem) {
  return mem / 1024;
}

function GetMeminMb(mem) {
  return GetMemInByte(mem) / 1024;
}

function GetMemInGb(mem) {
  return GetMeminMb(mem) / 1024;
}

// ==========================================
// CURRENT USER INFORMATION
// ==========================================

export async function GetCurrentUserInformation() {
  const currUser = os.userInfo();

  console.log(chalk.cyan.bold("\n========== CURRENT USER =========="));

  console.log("User Name      : ", currUser.username);
  console.log("Home Directory : ", currUser.homedir);
  console.log("User ID        : ", currUser.uid);
  console.log("Group ID       : ", currUser.gid);
  console.log("Shell          : ", currUser.shell);

  return currUser;
}

// ==========================================
// SYSTEM UPTIME
// ==========================================

export async function CheckSystemUptime() {
  const uptime = os.uptime();

  const minutes = uptime / 60;
  const hours = minutes / 60;
  const days = hours / 24;

  console.log(chalk.cyan.bold("\n========== SYSTEM UPTIME =========="));

  console.log("Seconds : ", RoundMathValues(uptime));
  console.log("Minutes : ", RoundMathValues(minutes));
  console.log("Hours   : ", RoundMathValues(hours));
  console.log("Days    : ", RoundMathValues(days));

  return uptime;
}

// ==========================================
// MEMORY INFORMATION
// ==========================================

export async function GetCurrUsedMemery() {
  const totalMem = os.totalmem();
  const freeMem = os.freemem();

  const currUsedMem = totalMem - freeMem;

  console.log(chalk.cyan.bold("\n========== MEMORY INFORMATION =========="));

  console.log("Total Memory : ", GetMemInGb(totalMem).toFixed(2), "GB");

  console.log("Used Memory  : ", GetMemInGb(currUsedMem).toFixed(2), "GB");

  console.log("Free Memory  : ", GetMemInGb(freeMem).toFixed(2), "GB");

  return {
    totalMem,
    freeMem,
    usedMem: currUsedMem,
  };
}

// ==========================================
// HARD DRIVE INFORMATION
// ==========================================

export async function GetHardDriveMemoryInformation(
  drivePath = process.platform === "win32" ? "C:\\" : "/",
) {
  try {
    const stats = await fsPromises.statfs(drivePath);

    const totalBytes = stats.bsize * stats.blocks;
    const freeBytes = stats.bsize * stats.bavail;
    const usedBytes = totalBytes - freeBytes;

    const totalGB = (totalBytes / 1024 ** 3).toFixed(2);
    const freeGB = (freeBytes / 1024 ** 3).toFixed(2);
    const usedGB = (usedBytes / 1024 ** 3).toFixed(2);

    console.log(chalk.cyan.bold("\n========== DRIVE INFORMATION =========="));

    console.log("Drive       : ", drivePath);
    console.log("Total Space : ", totalGB, "GB");
    console.log("Used Space  : ", usedGB, "GB");
    console.log("Free Space  : ", freeGB, "GB");

    return {
      totalGB,
      usedGB,
      freeGB,
    };
  } catch (err) {
    console.log(chalk.red("Error reading drive space:", err.message));

    return null;
  }
}

// ==========================================
// FILE CREATION
// ==========================================

export async function createNewFile(myPath, file, data) {
  try {
    const fullPath = path.join(myPath, file);

    const content =
      typeof data === "string" ? data : JSON.stringify(data, null, 2);

    await fsPromises.writeFile(fullPath, content);

    console.log(chalk.green("File has been created!"));

    return fullPath;
  } catch (err) {
    console.log(chalk.red("Something went wrong:", err.message));

    throw err;
  }
}

// ==========================================
// APPEND FILE CONTENT
// ==========================================

export async function CreateFile(filePath, data = "") {
  const content =
    typeof data === "string" ? data : JSON.stringify(data, null, 2);

  await fsPromises.appendFile(filePath, content + "\n");

  console.log(chalk.green("Content appended successfully!"));
}

// ==========================================
// CPU UTILIZATION
// ==========================================

function CalculateCpu(oldCpu, newCpu) {
  const oldTotal = Object.values(oldCpu.times).reduce((a, b) => a + b, 0);

  const newTotal = Object.values(newCpu.times).reduce((a, b) => a + b, 0);

  const idle = newCpu.times.idle - oldCpu.times.idle;

  const total = newTotal - oldTotal;

  const used = total - idle;

  return total === 0 ? "0.0" : ((100 * used) / total).toFixed(1);
}

// ==========================================
// CPU MONITORING
// ==========================================

function GetCpuUsage(oldCpus, newCpus) {
  return newCpus.map((cpu, index) => {
    if (!oldCpus[index]) {
      return {
        CPU: index,
        Usage: "N/A",
      };
    }

    return {
      CPU: index,
      Usage: CalculateCpu(oldCpus[index], cpu) + "%",
    };
  });
}

// ==========================================
// SYSTEM RESOURCE MONITORING
// ==========================================

let monitorInterval = null;

async function Montinor() {
  const oldCpus = os.cpus();

  await new Promise((resolve) => setTimeout(resolve, 1000));

  const newCpus = os.cpus();

  const usage = GetCpuUsage(oldCpus, newCpus);

  const totalMem = os.totalmem();

  const freeMem = os.freemem();

  const usedMem = totalMem - freeMem;

  const useMem = GetMemInGb(usedMem);

 

  console.log(chalk.cyan.bold("\n========== CPU MONITORING ==========\n"));

  console.table(usage);

  console.log(chalk.cyan.bold("\n========== MEMORY MONITORING ==========\n"));

  console.log("Used Memory : ", useMem.toFixed(2), "GB");

  console.log("Free Memory : ", GetMemInGb(freeMem).toFixed(2), "GB");

  console.log("Total Memory : ", GetMemInGb(totalMem).toFixed(2), "GB");

  if (useMem >= 14) {
    console.log(chalk.bgRed.white.bold(" HIGH MEMORY USAGE "));
  } else {
    console.log(chalk.bgGreen.black.bold(" NORMAL MEMORY USAGE "));
  }

  const logData = {
    timestamp: new Date().toISOString(),
    cpuUsage: usage,
    memory: {
      used: useMem.toFixed(2),
      free: GetMemInGb(freeMem).toFixed(2),
      total: GetMemInGb(totalMem).toFixed(2),
    },
  };

  try {
    await CreateFile(path.join(process.cwd(), "./system-monitor.log"), logData);
  } catch (error) {
    console.log(chalk.red(error.message));
  }
}

// ==========================================
// START / STOP MONITORING
// ==========================================

export async function MonitorSystemResource(interval = 3000) {
    console.clear();
  if (monitorInterval !== null) {
    console.log(chalk.yellow("Monitoring is already running."));

    return;
  }

  console.log(chalk.green("System monitoring started..."));

  await Montinor();

  monitorInterval = setInterval(async () => {
    await Montinor();
  }, interval);

  return function StopMonitoring() {
    if (monitorInterval !== null) {
      clearInterval(monitorInterval);

      monitorInterval = null;

      console.log(chalk.yellow("Monitoring stopped."));
    }
  };
}

// ==========================================
// SYSTEM ARCHITECTURE
// ==========================================

export function GetSystemArchitecture() {
  console.log(chalk.cyan.bold("\n========== SYSTEM ARCHITECTURE =========="));

  console.log("Architecture : ", os.arch());
  console.log("Platform     : ", os.platform());
  console.log("OS Type      : ", os.type());
  console.log("OS Release   : ", os.release());
  console.log("Hostname     : ", os.hostname());
  console.log("CPU Model    : ", os.cpus()[0]?.model ?? "Unknown");
  console.log("CPU Cores    : ", os.cpus().length);
}

// ==========================================
// NETWORK INTERFACES
// ==========================================

export function GetNetworkInformation() {
  const networkInfo = os.networkInterfaces();

  console.log(chalk.cyan.bold("\n========== NETWORK INFORMATION =========="));

  for (const [interfaceName, addresses] of Object.entries(networkInfo)) {
    console.log(chalk.yellow(`\nInterface: ${interfaceName}`));

    for (const address of addresses ?? []) {
      console.log("Family       : ", address.family);
      console.log("IP Address   : ", address.address);
      console.log("MAC Address  : ", address.mac);
      console.log("Internal     : ", address.internal);
      console.log("------------------------------");
    }
  }

  return networkInfo;
}

// ==========================================
// APPLICATION PROCESS INFORMATION
// ==========================================

export function GetCurrentProcessInformation() {
  console.log(chalk.cyan.bold("\n========== CURRENT PROCESS =========="));

  console.log("Process ID : ", process.pid);
  console.log("Node       : ", process.version);
  console.log("Platform   : ", process.platform);
  console.log("Memory     : ", process.memoryUsage());

  return process.memoryUsage();
}

export async function LogALLPortsStats() {
  const logFilePath = path.join(process.cwd(), "logs", "port-traffic.log");

  try {
    if (os.platform() !== "win32") {
      throw new Error("This implementation currently supports Windows only.");
    }

    const command = `
            $tcp = Get-NetTCPConnection -ErrorAction SilentlyContinue |
                Select-Object LocalAddress, LocalPort, RemoteAddress,
                    RemotePort, State, OwningProcess

            $udp = Get-NetUDPEndpoint -ErrorAction SilentlyContinue |
                Select-Object LocalAddress, LocalPort, OwningProcess

            $network = Get-NetAdapterStatistics -ErrorAction SilentlyContinue |
                Select-Object Name, ReceivedBytes, SentBytes,
                    ReceivedUnicastPackets, SentUnicastPackets,
                    ReceivedDiscardedPackets, OutboundDiscardedPackets

            @{
                tcp = @($tcp)
                udp = @($udp)
                network = @($network)
            } | ConvertTo-Json -Depth 5 -Compress
        `;

    const { stdout } = await execFileAsync(
      "powershell.exe",
      ["-NoProfile", "-NonInteractive", "-Command", command],
      { maxBuffer: 10 * 1024 * 1024 },
    );

    const stats = JSON.parse(stdout);

    const logData = {
      timestamp: new Date().toISOString(),

      tcpPorts: stats.tcp ?? [],

      udpPorts: stats.udp ?? [],

      networkTraffic: stats.network ?? [],
    };

    await fs.mkdir(path.dirname(logFilePath), {
      recursive: true,
    });

    await fs.appendFile(
      logFilePath,
      JSON.stringify(logData, null, 2) + "\n\n",
      "utf8",
    );

    console.log(chalk.green("Port statistics logged successfully."));
    console.log(chalk.cyan("TCP Ports:"), logData.tcpPorts.length);
    console.log(chalk.cyan("UDP Ports:"), logData.udpPorts.length);

    console.log("\nTCP Connections:");
    console.table(logData.tcpPorts);

    console.log("\nUDP Endpoints:");
    console.table(logData.udpPorts);

    console.log("\nNetwork Traffic:");
    console.table(logData.networkTraffic);

    return logData;
  } catch (error) {
    console.error(
      chalk.red("Unable to collect port statistics:"),
      error.message,
    );

    throw error;
  }
}
