import { RegexConfig } from "./regex.util";

export const validateMail = (email: string | undefined) => {
    if (!email) {
        console.log('No emails will be sent.')
    } else {
        if (RegexConfig.validEmail().test(email)) {
            console.log(`Emails will be sent to ${email}.`)
        } else {
            console.log(`Invalid email ${email}`);
            return;
        }
    }
}