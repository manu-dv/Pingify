export class RegexConfig {
    static avoidCommentsAndBlankedLines = () => {
        return /^(?!#)(?!\s*$).*$/gm;
    }

    static validEmail = () => {
        return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    }
}