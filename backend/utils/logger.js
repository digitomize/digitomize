import pc from 'picocolors';

function timestamp() {
  const d = new Date();
  return d.toISOString();
}

export const info = (...args) => {
  console.log(pc.cyan(`[INFO ${timestamp()}]`), ...args);
};

export const warn = (...args) => {
  console.log(pc.yellow(`[WARN ${timestamp()}]`), ...args);
};

export const error = (...args) => {
  console.error(pc.red(`[ERROR ${timestamp()}]`), ...args);
};

export const success = (...args) => {
  console.log(pc.green(`[OK ${timestamp()}]`), ...args);
};

export default { info, warn, error, success };
