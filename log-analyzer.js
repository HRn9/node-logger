const Logger = require('./logger');

class LogAnalyzer {
  constructor(baseDir = './logs') {
    this.logger = new Logger(baseDir);
  }

  async analyze(options = {}) {
    console.log('Log Analyzer');
    console.log('='.repeat(50));
    console.log(`Analyzing logs from: ${this.logger.baseDir}\n`);

    try {
      const logs = await this.logger.readAllLogs();

      if (logs.length === 0) {
        console.log('No logs found. Please run the log generator first.');
        return;
      }

      let filteredLogs = logs;
      
      if (options.type) {
        const originalCount = logs.length;
        filteredLogs = this.logger.filterLogsByLevel(logs, options.type);
        
        console.log(`Filter applied: ${options.type.toUpperCase()}`);
        console.log(`Showing ${filteredLogs.length} of ${originalCount} total entries\n`);
        
        if (filteredLogs.length === 0) {
          console.log(`No logs found with level: ${options.type.toUpperCase()}`);
          console.log('\nAvailable log levels:');
          const allStats = this.logger.calculateStatistics(logs);
          for (const [level, count] of Object.entries(allStats.byLevel)) {
            console.log(`  - ${level}: ${count} entries`);
          }
          return;
        }
      }

      const stats = this.logger.calculateStatistics(filteredLogs);
      this.displayStatistics(stats, options.type);

      if (options.verbose || options.type) {
        this.displaySampleEntries(filteredLogs, options.type ? 10 : 5);
      }

    } catch (error) {
      console.error(`Error analyzing logs: ${error.message}`);
      process.exit(1);
    }
  }

  displayStatistics(stats, filterType) {
    console.log('Statistics');
    console.log('-'.repeat(50));
    
    if (!filterType) {
      console.log(`Total log entries: ${stats.total}`);
      console.log(`Folders: ${stats.folders}`);
      console.log(`Files: ${stats.files}`);
      console.log('');
      console.log('Entries by level:');
      
      const sorted = Object.entries(stats.byLevel)
        .sort((a, b) => b[1] - a[1]);
      
      for (const [level, count] of sorted) {
        const percentage = ((count / stats.total) * 100).toFixed(1);
        const bar = '█'.repeat(Math.floor(count / stats.total * 30));
        console.log(`  ${level.padEnd(10)} : ${count.toString().padStart(5)} (${percentage}%) ${bar}`);
      }
    } else {
      console.log(`Filtered entries: ${stats.total}`);
      console.log(`Folders containing matches: ${stats.folders}`);
      console.log(`Files containing matches: ${stats.files}`);
    }
    
    console.log('');
  }

  displaySampleEntries(logs, count = 5) {
    console.log(`Sample Entries (showing ${Math.min(count, logs.length)} of ${logs.length})`);
    console.log('-'.repeat(50));
    
    const samples = logs.slice(0, count);
    
    for (const log of samples) {
      console.log(`[${log.folder}/${log.file}]`);
      console.log(`  ${log.content}`);
    }
    
    if (logs.length > count) {
      console.log(`\n... and ${logs.length - count} more entries`);
    }
    
    console.log('');
  }

  static displayHelp() {
    console.log('Log Analyzer - Analyzes generated log files');
    console.log('');
    console.log('Usage:');
    console.log('  node log-analyzer.js [options]');
    console.log('');
    console.log('Options:');
    console.log('  --type <level>     Filter logs by level (INFO, SUCCESS, WARNING, ERROR, DEBUG)');
    console.log('  --verbose, -v      Show sample log entries');
    console.log('  --help, -h         Display this help message');
    console.log('');
    console.log('Examples:');
    console.log('  node log-analyzer.js                    # Show all statistics');
    console.log('  node log-analyzer.js --type error       # Show only ERROR logs');
    console.log('  node log-analyzer.js --type success -v  # Show SUCCESS logs with samples');
    console.log('');
  }
}

function parseArguments() {
  const args = process.argv.slice(2);
  const options = {
    type: null,
    verbose: false,
    help: false
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i].toLowerCase();
    
    switch (arg) {
      case '--type':
        if (i + 1 < args.length) {
          options.type = args[++i];
        } else {
          console.error('Error: --type requires a value');
          process.exit(1);
        }
        break;
      
      case '--verbose':
      case '-v':
        options.verbose = true;
        break;
      
      case '--help':
      case '-h':
        options.help = true;
        break;
      
      default:
        console.error(`Error: Unknown option '${args[i]}'`);
        console.log('Use --help to see available options');
        process.exit(1);
    }
  }

  return options;
}

if (require.main === module) {
  const options = parseArguments();
  
  if (options.help) {
    LogAnalyzer.displayHelp();
    process.exit(0);
  }

  const analyzer = new LogAnalyzer();
  
  analyzer.analyze(options).catch(error => {
    console.error('Fatal error:', error.message);
    process.exit(1);
  });
}

module.exports = LogAnalyzer;