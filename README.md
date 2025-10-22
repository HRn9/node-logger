🐱 Cat Log Generator & Analyzer

A fun Node.js project that generates, stores, and analyzes log files about cat adventures.
Includes two main scripts:
	•	log-generator.js — periodically creates folders and log files filled with random cat events.
	•	log-analyzer.js — reads all generated logs, filters them by level, and displays statistics.

⸻

🐾 1. Log Generator

The log generator continuously creates folders and log files with random entries such as “Murzic knocked over a vase!” or “Barsik successfully caught a toy mouse!”.

Run the generator

node log-generator.js

What happens
	•	A new folder is created every 60 seconds.
	•	A new log file is created every 10 seconds.
	•	Each file contains 5–15 random log entries with levels:
	•	INFO, SUCCESS, WARNING, ERROR, DEBUG

Example output

🐱 Starting the cat log generator...
📁 Logs will be saved to: ./logs
🐾 Watching our fluffy friends' adventures!

🗂️  [2025-10-22T17:30:00.123Z] Created new folder: 2025-10-22_17-30
📝 [2025-10-22T17:30:10.456Z] Created log file: 2025-10-22_17-30/log_10-456.log (9 cat events)
✅ Cat log generator started successfully!
📂 New folder every 60 seconds
📄 New log file every 10 seconds
🛑 Press Ctrl+C to stop

Stop the generator

Press Ctrl + C at any time:

🛑 Stopping the cat log generator...
✅ Generator stopped. Cats are resting! 😺


⸻

📊 2. Log Analyzer

The log analyzer scans all generated logs, counts entries by level, and optionally filters or displays samples.

Run the analyzer

node log-analyzer.js

Options

Option	Description
--type <level>	Filter logs by level (INFO, SUCCESS, WARNING, ERROR, DEBUG)
--verbose, -v	Show sample log entries
--help, -h	Show usage help

Examples

node log-analyzer.js
# → Show overall statistics

node log-analyzer.js --type error
# → Show only ERROR logs

node log-analyzer.js --type success -v
# → Show SUCCESS logs with sample entries


⸻

Example Output

Without filters

Log Analyzer
==================================================
Analyzing logs from: ./logs

Statistics
--------------------------------------------------
Total log entries: 532
Folders: 12
Files: 48

Entries by level:
  INFO       :   180 (33.8%) ████████████████
  SUCCESS    :   120 (22.6%) ██████████
  WARNING    :   105 (19.7%) ████████
  ERROR      :    80 (15.0%) ██████
  DEBUG      :    47 ( 8.8%) ████

Filtered output

Filter applied: ERROR
Showing 80 of 532 total entries

Statistics
--------------------------------------------------
Filtered entries: 80
Folders containing matches: 8
Files containing matches: 12

Sample Entries (showing 10 of 80)
--------------------------------------------------
[2025-10-22_17-30/log_10-456.log]
  [2025-10-22T17:30:10.789Z] [ERROR] Murzik knocked over a vase! Critical failure!
[2025-10-22_17-30/log_20-123.log]
  [2025-10-22T17:30:20.123Z] [ERROR] Barsik got stuck in a box and is meowing loudly

... and 70 more entries


⸻

🧠 Project Structure

.
├── log-generator.js   # Generates cat logs
├── log-analyzer.js    # Analyzes and filters log data
├── logger.js          # Shared helper for reading, writing, and parsing logs
└── logs/              # Generated logs stored here


⸻

🐈 Example Log Entry

[2025-10-22T17:30:10.456Z] [SUCCESS] Murzik successfully caught a toy mouse!


⸻

⚙️ How It Works
	•	logger.js handles:
	•	Creating directories and files
	•	Generating random messages and levels
	•	Reading and parsing log files
	•	Calculating statistics
	•	log-generator.js runs continuously, generating logs on intervals.
	•	log-analyzer.js provides a CLI for viewing and filtering results.

⸻

🧾 License

MIT License — free to use, modify, and share.

⸻

Would you like me to add a “Setup with npm scripts” section (e.g. npm run generate / npm run analyze) to make running easier?