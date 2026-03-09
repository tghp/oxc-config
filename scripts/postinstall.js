const fs = require('fs');
const path = require('path');

function findProjectRoot(start) {
  let dir = start;

  while (dir !== path.parse(dir).root) {
    if (fs.existsSync(path.join(dir, 'package.json'))) {
      return dir;
    }
    dir = path.dirname(dir);
  }

  return start;
}

const cwd = process.env.INIT_CWD || process.cwd();
const projectRoot = findProjectRoot(cwd);

const source = path.join(__dirname, '.oxfmtrc.json');
const target = path.join(projectRoot, '.oxfmtrc.json');

if (!fs.existsSync(target)) {
  fs.copyFileSync(source, target);
  console.log(`Created oxfmt.json in ${projectRoot}`);
} else {
  console.log('oxfmt.json already exists, skipping');
}
