const fs = require('fs');
const path = require('path');

function parseValue(rawValue) {
    const value = rawValue.trim();
    const quote = value[0];

    if ((quote === '"' || quote === "'") && value[value.length - 1] === quote) {
        return value.slice(1, -1);
    }

    return value;
}

function loadFile(filePath) {
    if (!fs.existsSync(filePath)) {
        return;
    }

    const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);

    for (const line of lines) {
        const trimmed = line.trim();

        if (!trimmed || trimmed.startsWith('#')) {
            continue;
        }

        const separator = trimmed.indexOf('=');

        if (separator === -1) {
            continue;
        }

        const key = trimmed.slice(0, separator).trim();
        const value = parseValue(trimmed.slice(separator + 1));

        if (key && process.env[key] === undefined) {
            process.env[key] = value;
        }
    }
}

function loadEnv(rootDir = path.join(__dirname, '..')) {
    loadFile(path.join(rootDir, '.env.local'));
    loadFile(path.join(rootDir, '.env'));
}

module.exports = loadEnv;
