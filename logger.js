const fs = require('fs').promises;
const path = require('path');

class Logger {
  constructor(baseDir = './logs') {
    this.baseDir = baseDir;
    this.logLevels = ['INFO', 'SUCCESS', 'WARNING', 'ERROR', 'DEBUG'];
  }

  async ensureBaseDir() {
    try {
      await fs.mkdir(this.baseDir, { recursive: true });
    } catch (error) {
      if (error.code !== 'EEXIST') {
        throw new Error(`Failed to create base directory: ${error.message}`);
      }
    }
  }

  getFolderName(timestamp = new Date()) {
    const year = timestamp.getFullYear();
    const month = String(timestamp.getMonth() + 1).padStart(2, '0');
    const day = String(timestamp.getDate()).padStart(2, '0');
    const hour = String(timestamp.getHours()).padStart(2, '0');
    const minute = String(timestamp.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}_${hour}-${minute}`;
  }

  getFileName(timestamp = new Date()) {
    const second = String(timestamp.getSeconds()).padStart(2, '0');
    const ms = String(timestamp.getMilliseconds()).padStart(3, '0');
    return `log_${second}-${ms}.log`;
  }

  async createFolder(folderName) {
    const folderPath = path.join(this.baseDir, folderName);
    try {
      await fs.mkdir(folderPath, { recursive: true });
      return folderPath;
    } catch (error) {
      throw new Error(`Failed to create folder ${folderName}: ${error.message}`);
    }
  }

  generateLogEntry() {
    const level = this.logLevels[Math.floor(Math.random() * this.logLevels.length)];
    const timestamp = new Date().toISOString();
    
    const catNames = ['Murzic', 'Barsik', 'Pushok', 'Tishka', 'Ryzhik', 'Snezhok', 'Markiz', 'Bublik', 'Vaska', 'Masyanya'];
    const catName = catNames[Math.floor(Math.random() * catNames.length)];
    
    const messages = {
      INFO: [
        `${catName} woke up and stretched`,
        `${catName} is sitting by the window watching the birds`,
        `${catName} is purring happily`,
        `${catName} is sharpening claws on the scratching post`,
        `${catName} is grooming after eating`,
        `${catName} found a sunny spot and lay down in it`
      ],
      SUCCESS: [
        `${catName} successfully caught a toy mouse!`,
        `${catName} jumped up to the top shelf of the wardrobe`,
        `${catName} ate all of its food`,
        `${catName} buried everything neatly in the litter box`,
        `${catName} got a treat for good behavior`,
        `${catName} allowed to be petted for a whole 5 minutes!`
      ],
      WARNING: [
        `${catName} looks at the vase with suspicious interest`,
        `${catName} has been under the sofa for too long`,
        `${catName} refused favorite food — might be in a bad mood`,
        `${catName} is running around the apartment at 3 AM`,
        `${catName} tries to steal food from the table`,
        `${catName} hisses at the vacuum cleaner`
      ],
      ERROR: [
        `${catName} knocked over a vase with flowers! Critical error!`,
        `${catName} got stuck in a box and is meowing loudly`,
        `${catName} can’t find the litter box`,
        `${catName} scratched the new couch`,
        `${catName} brought a "gift" — a dead mouse`,
        `${catName} refuses to go to the vet`
      ],
      DEBUG: [
        `${catName} has been staring into the void for 10 minutes`,
        `${catName} suddenly started running for no reason`,
        `${catName} is trying to catch its own tail`,
        `${catName} makes strange noises watching birds`,
        `${catName} checks the water bowl with a paw`,
        `${catName} falls asleep in the most awkward position`
      ]
    };
    
    const messageList = messages[level];
    const message = messageList[Math.floor(Math.random() * messageList.length)];
    
    return `[${timestamp}] [${level}] ${message}`;
  }

  async writeLog(folderName, fileName, content) {
    const filePath = path.join(this.baseDir, folderName, fileName);
    try {
      await fs.appendFile(filePath, content + '\n', 'utf8');
      return filePath;
    } catch (error) {
      throw new Error(`Failed to write log to ${filePath}: ${error.message}`);
    }
  }

  async readAllLogs() {
    const logs = [];
    
    try {
      await this.ensureBaseDir();
      const folders = await fs.readdir(this.baseDir);
      
      for (const folder of folders) {
        const folderPath = path.join(this.baseDir, folder);
        
        try {
          const stat = await fs.stat(folderPath);
          if (!stat.isDirectory()) continue;
          
          const files = await fs.readdir(folderPath);
          
          for (const file of files) {
            if (!file.endsWith('.log')) continue;
            
            const filePath = path.join(folderPath, file);
            try {
              const content = await fs.readFile(filePath, 'utf8');
              const lines = content.split('\n').filter(line => line.trim());
              
              for (const line of lines) {
                logs.push({
                  folder,
                  file,
                  content: line,
                  parsed: this.parseLogEntry(line)
                });
              }
            } catch (readError) {
              console.error(`Warning: Could not read file ${filePath}: ${readError.message}`);
            }
          }
        } catch (statError) {
          console.error(`Warning: Could not process ${folder}: ${statError.message}`);
        }
      }
      
      return logs;
    } catch (error) {
      throw new Error(`Failed to read logs: ${error.message}`);
    }
  }

  parseLogEntry(logLine) {
    const regex = /^\[([^\]]+)\]\s+\[([^\]]+)\]\s+(.+)$/;
    const match = logLine.match(regex);
    
    if (match) {
      return {
        timestamp: match[1],
        level: match[2],
        message: match[3]
      };
    }
    
    return null;
  }

  filterLogsByLevel(logs, level) {
    const normalizedLevel = level.toUpperCase();
    return logs.filter(log => 
      log.parsed && log.parsed.level === normalizedLevel
    );
  }

  calculateStatistics(logs) {
    const stats = {
      total: logs.length,
      byLevel: {},
      folders: new Set(),
      files: new Set()
    };

    for (const log of logs) {
      if (log.parsed) {
        const level = log.parsed.level;
        stats.byLevel[level] = (stats.byLevel[level] || 0) + 1;
      }
      stats.folders.add(log.folder);
      stats.files.add(`${log.folder}/${log.file}`);
    }

    stats.folders = stats.folders.size;
    stats.files = stats.files.size;

    return stats;
  }
}

module.exports = Logger;