export interface Host {
    id: string,
    isAlive: boolean;
    revive: boolean;
    notified: boolean;
    attempts: number;
}

export class Host implements Host {

    constructor (id: string, isAlive: boolean, revive: boolean, notified: boolean, attempts: number) {
        this.id = id;
        this.isAlive = isAlive;
        this.revive = revive;
        this.notified = notified;
        this.attempts = attempts;
    }

}