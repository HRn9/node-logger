const Logger = require('./logger');

class LogGenerator {
  constructor(baseDir = './logs') {
    this.logger = new Logger(baseDir);
    this.currentFolder = null;
    this.folderInterval = null;
    this.logInterval = null;
    this.isRunning = false;
  }

  async start() {
    if (this.isRunning) {
      console.log('Log generator is already running');
      return;
    }

    this.isRunning = true;
    console.log('🐱 Starting the cat log generator...');
    console.log(`📁 Logs will be saved to: ${this.logger.baseDir}`);
    console.log('🐾 Watching our fluffy friends\' adventures!\n');
    
    try {
      await this.logger.ensureBaseDir();
      await this.createNewFolder();
      
      this.folderInterval = setInterval(async () => {
        try {
          await this.createNewFolder();
        } catch (error) {
          console.error(`Error creating folder: ${error.message}`);
        }
      }, 60000);
  
      this.logInterval = setInterval(async () => {
        try {
          await this.createLogFile();
        } catch (error) {
          console.error(`Error creating log file: ${error.message}`);
        }
      }, 10000);

      await this.createLogFile();
      
      console.log('✅ Cat log generator started successfully!');
      console.log('📂 New folder every 60 seconds');
      console.log('📄 New log file every 10 seconds');
      console.log('🛑 Press Ctrl+C to stop\n');
      
    } catch (error) {
      console.error(`Failed to start log generator: ${error.message}`);
      this.stop();
      process.exit(1);
    }
  }

  async createNewFolder() {
    const folderName = this.logger.getFolderName();
    
    if (this.currentFolder !== folderName) {
      await this.logger.createFolder(folderName);
      this.currentFolder = folderName;
      console.log(`🗂️  [${new Date().toISOString()}] Created new folder: ${folderName}`);
    }
  }

  async createLogFile() {
    if (!this.currentFolder) {
      console.error('No folder available for logging');
      return;
    }

    const fileName = this.logger.getFileName();
    
    const entryCount = Math.floor(Math.random() * 11) + 5;
    const entries = [];
    
    for (let i = 0; i < entryCount; i++) {
      entries.push(this.logger.generateLogEntry());
    }
    
    const content = entries.join('\n');
    await this.logger.writeLog(this.currentFolder, fileName, content);
    
    console.log(`📝 [${new Date().toISOString()}] Created log file: ${this.currentFolder}/${fileName} (${entryCount} cat events)`);
  }

  stop() {
    if (!this.isRunning) {
      return;
    }

    console.log('\n🛑 Stopping the cat log generator...');
    
    if (this.folderInterval) {
      clearInterval(this.folderInterval);
      this.folderInterval = null;
    }
    
    if (this.logInterval) {
      clearInterval(this.logInterval);
      this.logInterval = null;
    }
    
    this.isRunning = false;
    console.log('✅ Generator stopped. Cats are resting! 😺');
  }
}

if (require.main === module) {
  const generator = new LogGenerator();
  
  process.on('SIGINT', () => {
    console.log('\n\nReceived interrupt signal...');
    generator.stop();
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    console.log('\n\nReceived termination signal...');
    generator.stop();
    process.exit(0);
  });

  generator.start().catch(error => {
    console.error('Fatal error:', error.message);
    process.exit(1);
  });
}

module.exports = LogGenerator;