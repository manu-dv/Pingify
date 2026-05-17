import 'dotenv/config';
import fs from 'fs/promises';
import { yarg } from './plugins/argsv.plugin';
import { sendPing } from './services/ping.service';
import { sendMail } from './services/mail.service';
import { createLog } from './services/log.service';
import { readFile } from './services/file.service';
import { validateMail } from './utils/validators.util';
import { getHostsFromFile, hostFileExists } from './services/host.service';

// Messages
const initMessageFile = `# Write the IP addresses or domain in this file. 
# You can add comments by putting a ‘#’ in front of them to remind yourself which computer each IP address corresponds to!

# This is an example
127.0.0.1`;
const createdFileMessage = 'The ‘hosts.txt’ file has been created. Open it and enter the IP addresses or domains you need.';
const startToolMessage = 'File found! Any issues will be logged in ‘hosts.log’ and via email if that option was selected when running the tool.';

// Globals
const file = './hosts.txt';
const log = './hosts.log'
const email = yarg.e;

(async () => {
    await main();
})();

async function main() {
    const dirContent = await fs.readdir(".", { recursive: true });

    hostFileExists(dirContent,createdFileMessage,file,initMessageFile);

    console.log(startToolMessage);

    validateMail(email);

    const fileContent = await readFile(file);

    const hosts = getHostsFromFile(fileContent);

    do {
        await sendPing(hosts);
        if (email) await sendMail(hosts, email);
        await createLog(hosts, log);
        await new Promise(resolve => setTimeout(resolve, 30000));
    } while (true);
}