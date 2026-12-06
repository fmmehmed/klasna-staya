const cdn = 'https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/';
importScripts(cdn + 'skulpt.min.js', cdn + 'skulpt-stdlib.js');

self.onmessage = async ({ data: { code, input } }) => {
  let output = '';
  let next = 0;
  const lines = input.split(/\r?\n/);
  try {
    Sk.configure({
      __future__: Sk.python3,
      execLimit: 1600,
      inputfun: () => lines[next++] ?? '',
      output: chunk => {
        output += chunk;
        if (output.length > 12000) throw new Error('Изходът е твърде дълъг.');
      },
      read: path => {
        if (!Object.hasOwn(Sk.builtinFiles.files, path)) throw new Error('Няма такъв модул: ' + path);
        return Sk.builtinFiles.files[path];
      }
    });
    await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<lesson>', false, code, true));
    self.postMessage({ output });
  } catch (error) {
    self.postMessage({ output, error: String(error) });
  }
};
