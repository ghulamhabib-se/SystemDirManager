# xSysman CLI — System Monitor & File Manager

A lightweight Node.js command-line tool for real-time CPU and memory monitoring, file system management, and quick terminal diagnostics.

---

## Prerequisites

- **Node.js** v18 or higher (v20+ recommended)
- **npm** (included with Node.js)

---

## Installation

1. **Clone or open your project directory:**
   ```bash
   cd path/to/your/project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Link the CLI globally:**
   ```bash
   npm link
   ```
   *(If updating an existing link on Windows, use `npm link --force`.)*

---

## Usage

Run the CLI from any folder in your terminal using the `xSysman` command:

```bash
xSysman
```

### Interactive Menu Options

Once launched, select an option by entering its number:

| Option | Action | Description |
| :--- | :--- | :--- |
| **1** | `CreateFolder` | Creates a new directory at the specified path. |
| **2** | `CreateFile` | Creates a new empty or initialized file. |
| **3** | `WriteFile` | Writes or appends content to an existing file. |
| **4** | `DeleteFile` | Deletes a target file from the disk. |
| **5** | `ListContent` | Lists all files and folders inside a directory. |
| **6** | `ReadFile` | Reads and displays UTF-8 text content from a file. |
| **7** | `CheckFileStat` | Displays file type, size (KB), creation date, and last modified time. |

---

## Configuration (`package.json`)

Ensure your `package.json` includes the ES module flag and the `bin` mapping:

```json
{
  "name": "xsysman",
  "version": "1.0.0",
  "type": "module",
  "bin": {
    "xSysman": "./fileHandling.js"
  },
  "dependencies": {
    "chalk": "^5.3.0"
  }
}
```

> **Note:** Make sure `#!/usr/bin/env node` is placed on **line 1** of your entry JavaScript file (`fileHandling.js`) so Windows and Unix terminals execute it with Node.js instead of opening it in a text editor.

---

## Troubleshooting

- **Windows PowerShell Execution Policy Error:**
  If PowerShell blocks running `xSysman`, run this once as the current user:
  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
  ```
- **Unlinking the Command:**
  To remove the global `xSysman` command later:
  ```bash
  npm unlink -g xsysman
  ```
