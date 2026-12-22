const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

module.exports = async context => {
  if (context.electronPlatformName !== 'win32') return;

  const appOutDir = context.appOutDir;
  const productName = context.packager.appInfo.productFilename;
  const exe = path.join(appOutDir, productName + '.exe');
  if (!fs.existsSync(exe)) throw new Error('App executable not found: ' + exe);

  const rcedit = path.join(__dirname, 'tools', 'rcedit-x64.exe');
  const icon = path.join(__dirname, 'icon.ico');
  const version = require('./package.json').version + '.0';

  execFileSync(rcedit, [
    exe,
    '--set-version-string', 'FileDescription', 'Isaippezhai Nova',
    '--set-version-string', 'ProductName', 'Isaippezhai Nova',
    '--set-version-string', 'InternalName', 'Isaippezhai Nova',
    '--set-version-string', 'OriginalFilename', 'Isaippezhai Nova.exe',
    '--set-file-version', version,
    '--set-product-version', version,
    '--set-icon', icon
  ], { stdio: 'inherit' });
};
