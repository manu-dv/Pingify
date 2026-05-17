import ping from 'ping';
import { Host } from '../models/host.model';

export const sendPing = async (hosts: Host[] | null) => {
    if (!hosts) return;
    const probes = hosts.map((host) => {
        return new Promise<void>((resolve) => {
            ping.sys.probe(host.id, function (response) {
                if (!response?.alive) {
                    host.attempts != 3 ? host.attempts++ : host.isAlive = false;
                    console.log(`Host ${host.id} not responds, attempt ${host.attempts}, is alive ${host.isAlive}`);
                } else {
                    if (host.attempts > 0) {
                        host.isAlive = true;
                        host.revive = true;
                        host.notified = true;
                        host.attempts = 0;
                        console.log('está vivo!');
                    }
                }
                resolve();
            });
        });
    });

    await Promise.all(probes);
}