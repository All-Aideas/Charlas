// @funcion Clasificar convocatorias
// @criterio Ordena las fechas válidas, descarta vencidas y avisa si falla la carga
// @riesgo alto
// @archivos radar-de-charlas/index.html
const test=require('node:test'), assert=require('node:assert/strict'), vm=require('node:vm'), fs=require('node:fs')
const codigo=fs.readFileSync('radar-de-charlas/index.html','utf8').split('<script>')[1].split('</script>')[0]
async function cargar(datos,ok=true){
  const errores=[], crear=tag=>({tag,hijos:[],append(...x){this.hijos.push(...x)},prepend(x){this.hijos.unshift(x)}})
  const nodos={s:crear('p'),l:crear('main')}
  await vm.runInNewContext(codigo,{fetch:async()=>({ok,json:async()=>datos}),document:{getElementById:id=>nodos[id],createElement:crear},console:{info(){},error:e=>errores.push(e)}},{timeout:1000})
  return {...nodos,errores}
}
const ficha=(evento,cierra)=>({evento,cierra,convocatoria:'abierta'})
test('ordena y excluye cerradas',async()=>{
  const {s,l}=await cargar([ficha('tarde','2098-01-02'),ficha('antes','2098-01-01'),ficha('vieja','2001-01-01')])
  assert.match(s.textContent,/^2 convocatorias/)
  assert.equal(l.hijos[1].hijos[1].hijos[0].textContent,'antes')
})
test('fecha imposible no se convierte al mes siguiente',async()=>{
  const {l}=await cargar([ficha('dato','2098-02-31')])
  assert.equal(l.hijos[1].hijos[0].hijos[0].textContent,'Sin fecha de cierre')
})
test('HTTP fallido da causa segura',async()=>{
  const {s,errores}=await cargar([],false)
  assert.match(s.textContent,/No se pudo/)
  assert.match(errores.join(' '),/cargar.*HTTP/)
})
