// Работник за Python 3 (Skulpt). Един отделен интерпретатор изпълнява всеки тест.
const cdn = 'https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/';
importScripts(cdn + 'skulpt.min.js', cdn + 'skulpt-stdlib.js');

async function execute(code,input,strict) {
  let output='',next=0;
  const lines=String(input??'').split(/\r?\n/);
  try {
    Sk.configure({
      __future__:Sk.python3,
      execLimit:1600,
      inputfun:()=>{
        if(strict&&next>=lines.length)throw new Error('Входните данни свършиха. Провери броя извиквания на input().');
        return lines[next++]??'';
      },
      output:chunk=>{
        output+=chunk;
        if(output.length>12000)throw new Error('Изходът е твърде дълъг.');
      },
      read:path=>{
        if(!Object.hasOwn(Sk.builtinFiles.files,path))throw new Error('Няма такъв модул: '+path);
        return Sk.builtinFiles.files[path];
      }
    });
    // Sk.importMainWithBody създава ново глобално пространство за всяко изпълнение.
    await Sk.misceval.asyncToPromise(()=>Sk.importMainWithBody('<lesson>',false,String(code),true));
    return {output};
  } catch(error) {
    return {output,error:String(error)};
  }
}

self.onmessage=async({data})=>{
  const {code,input,inputs}=data;
  if(Array.isArray(inputs)){
    if(inputs.length<1||inputs.length>12){self.postMessage({error:'Невалиден набор от тестове.'});return;}
    const results=[];
    for(const entry of inputs)results.push(await execute(code,entry,true));
    self.postMessage({results});
  }else{
    // Запазена съвместимост с по-старите учебни задачи.
    self.postMessage(await execute(code,input,false));
  }
};
