#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const packageJsonPath = path.join(__dirname, 'package.json');

// Đọc package.json
function readPackageJson() {
    try {
        const content = fs.readFileSync(packageJsonPath, 'utf8');
        return JSON.parse(content);
    } catch (error) {
        console.error('Error reading package.json:', error.message);
        process.exit(1);
    }
}

// Ghi package.json
function writePackageJson(packageJson) {
    try {
        const content = JSON.stringify(packageJson, null, 2) + '\n';
        fs.writeFileSync(packageJsonPath, content, 'utf8');
    } catch (error) {
        console.error('Error writing package.json:', error.message);
        process.exit(1);
    }
}

// Tăng version
function incrementVersion(version, type = 'patch') {
    const parts = version.split('.').map(Number);
    
    if (parts.length !== 3) {
        throw new Error(`Invalid version format: ${version}`);
    }
    
    let [major, minor, patch] = parts;
    
    patch++;
    
    return `${major}.${minor}.${patch}`;
}

// Main function
function main() {
    const args = process.argv.slice(2);
    const type = args[0] || 'patch';
    
    if (!['patch', 'minor', 'major'].includes(type.toLowerCase())) {
        console.error('Invalid version type. Use: patch, minor, or major');
        console.log('Usage: node updateversion.js [patch|minor|major]');
        process.exit(1);
    }
    
    const packageJson = readPackageJson();
    const currentVersion = packageJson.version;
    const newVersion = incrementVersion(currentVersion, type);
    
    packageJson.version = newVersion;
    writePackageJson(packageJson);
    
    console.log(`✅ Version updated: ${currentVersion} → ${newVersion} (${type})`);
}

main();

