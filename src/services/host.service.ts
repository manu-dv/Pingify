import { makeFile } from "./file.service";
import { Host } from "../models/host.model";
import { RegexConfig } from "../utils/regex.util";

export const hostFileExists = async (dirContent: string[], createdFileMessage: string, file: string, initMessageFile: string) => {
    if (!dirContent.includes('hosts.txt')) {
        console.log(createdFileMessage)
        await makeFile(file, initMessageFile);
        return;
    }
}

export const getHostsFromFile = (fileContent: string) => {
    const regex: RegExp = RegexConfig.avoidCommentsAndBlankedLines();
    const simpleHosts = fileContent.match(regex);
    if (simpleHosts === null) {
        console.error('No IP addresses or domains were found in the ‘hosts.txt’ file.');
        return null;;
    }

    let hosts: Host[] = [];
    simpleHosts.forEach((simpleHost) => {
        hosts.push(new Host(
            simpleHost,
            true,
            false,
            false,
            0
        ));
    });

    return hosts;
}