import nodemailer from 'nodemailer';
import { Host } from "../models/host.model";

export const sendMail = async (hosts: Host[] | null, email: string) => {
    if (!hosts || !email) return;

    const transporter = nodemailer.createTransport({
        host: process.env.MAIL_SERVER,
        port: Number(process.env.MAIL_PORT) || 587,
        secure: false,
        auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASSWD
        }
    });

    const deadHosts = hosts.filter(host => host.attempts === 3 && host.isAlive);
    const deadEmails = deadHosts.map(host =>
        transporter.sendMail({
            from: email,
            to: email,
            subject: `⚠️ Host ${host.id} is not responding`,
            text: `Host ${host.id} is down - ${new Date().toDateString()} ${new Date().toLocaleTimeString()}`,
            html: `<b>Host ${host.id} is down</b><br>Time: ${new Date().toDateString()} ${new Date().toLocaleTimeString()}`
        })
    );

    const reviveHosts = hosts.filter(host => host.attempts === 0 && host.isAlive && host.notified);
    const reviveEmails = reviveHosts.map(host =>
        transporter.sendMail({
            from: email,
            to: email,
            subject: `✅ Host ${host.id} is now online`,
            text: `Host ${host.id} has revived - ${new Date().toDateString()} ${new Date().toLocaleTimeString()}`,
            html: `<b>Host ${host.id} is now online</b><br>Time: ${new Date().toDateString()} ${new Date().toLocaleTimeString()}`
        })
    );

    try {
        await Promise.all([...deadEmails, ...reviveEmails]);
    } catch (error) {
        console.log('Error sending emails:', error);
    }

    reviveHosts.forEach(host => host.notified = false);
}