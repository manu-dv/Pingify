import fs from 'fs/promises';
import { Host } from "../models/host.model";

export const createLog = async (hosts: Host[] | null, file: string) => {
    if (!hosts) return;
    const writesIsNotAlive = hosts
        .filter(host => host.attempts === 3 && host.isAlive)
        .map(host => fs.appendFile(file, `${host.id} is not alive - ${new Date().toDateString()} ${new Date().toLocaleTimeString()}\n`));

    const reviveHosts = hosts.filter(host => host.attempts === 0 && host.isAlive && host.revive);
    const writesRevive = reviveHosts
        .map(host => fs.appendFile(file, `${host.id} revive - ${new Date().toDateString()} ${new Date().toLocaleTimeString()}\n`));

    await Promise.all(writesIsNotAlive);
    await Promise.all(writesRevive);

    reviveHosts.forEach(host => host.revive = false);
}