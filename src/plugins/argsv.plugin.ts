import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

export const yarg = yargs(hideBin(process.argv))
    .option('e', {
        alias: 'email',
        type: 'string',
        description: 'Email to send host information-'
    })
    .parseSync()