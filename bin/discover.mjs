import {discover} from '../src/discover.mjs';

if (process.argv.length !== 3 || process.argv[2] !== '--live') {
  console.log('Use node bin/discover.mjs --live to inspect the public Claude MCP tool catalog.');
  console.log('For the offline checks run node --test test/discovery.test.mjs.');
} else {
  try {
    console.log(JSON.stringify(await discover(), null, 2));
  } catch (error) {
    console.error('Discovery failed:', error.message);
    process.exitCode = 1;
  }
}
