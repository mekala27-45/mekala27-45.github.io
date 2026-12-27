import {plan} from './plan.mjs'
const $ = id => document.getElementById(id)
const colors = ['#ffd485','#92ccb8','#ffac8b','#c3c6ed','#c6dd85','#ecc0d8']
let current

function element(tag, text, cls) {
  const node = document.createElement(tag)
  node.textContent = text
  if (cls) node.className = cls
  return node
}
function layout(title, bars) {
  const section = element('section','')
  section.append(element('h2',title+' · '+bars.length+(bars.length===1?' bar':' bars')))
  bars.forEach(({parts,allowance,offcut},i)=>{
    const row = element('div','','bar')
    const label = element('div','','row')
    label.append(element('small','BAR '+(i+1)),element('small',allowance+' mm gaps / '+offcut+' mm left'))
    const track = element('div','','track')
    track.setAttribute('aria-hidden','true')
    parts.forEach(({id,mm},j)=>{
      if (j) {
        const gap = element('span','','cut')
        gap.style.width = current.gap/current.stock*100+'%'
        track.append(gap)
      }
      const part = element('span',mm/current.stock>=0.14?'#'+id:'','part')
      part.style.width = mm/current.stock*100+'%'
      part.style.backgroundColor = colors[(id-1)%colors.length]
      track.append(part)
    })
    const list = parts.map(p=>'#'+p.id+' · '+p.mm+' mm').join(' / ')
    row.append(label,track,element('div',list,'ticket'))
    section.append(row)
  })
  return section
}
function invalidate(message) {
  current = null
  $('results').hidden = true
  $('warning').textContent = message
}
function integer(raw) {
  return /^\d+$/.test(raw.trim()) ? Number(raw) : NaN
}
function calculate() {
  try {
    const lengths = $('pieces').value.trim().split(/\s*,\s*|\s+/).map(integer)
    current = plan(integer($('stock').value),integer($('gap').value),lengths)
  } catch (error) {
    invalidate(error.message)
    return
  }
  $('results').hidden = false
  $('warning').textContent = ''
  const {stock,gap,exact,greedy,lengths} = current
  const saved = greedy.length-exact.length
  $('spec').textContent = lengths.length+' pieces / '+stock+' mm stock / '+gap+' mm gap'
  $('summary').textContent = saved ? 'Save '+saved+(saved===1?' bar':' bars')+' with the exact plan.' : 'First fit already reaches the minimum.'
  $('reason').textContent = 'The quick layout places longest pieces first. The exact solver checked '+((1<<lengths.length)-1).toLocaleString('en-US')+' nonempty subsets.'
  $('paper').replaceChildren(layout('Minimum stock',exact),layout('First fit decreasing',greedy))
}
$('order').oninput = ()=>invalidate('Recalculate to see the updated order.')
$('order').onsubmit = e=>{e.preventDefault();calculate()}
$('load-sample').onclick = ()=>{$('order').reset();calculate()}
$('download').onclick = ()=>{
  if (!current) return
  const rows = ['bar,stock_mm,piece_id,length_mm,gap_before_mm,offcut_after_last_mm']
  current.exact.forEach((bar,i)=>bar.parts.forEach((p,j)=>{
    rows.push([i+1,current.stock,p.id,p.mm,j?current.gap:0,j===bar.parts.length-1?bar.offcut:''].join(','))
  }))
  const file = new Blob([rows.join('\r\n')+'\r\n'],{type:'text/csv'})
  const link = element('a','')
  link.download = 'kerfplan.csv'
  link.href = URL.createObjectURL(file)
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
calculate()
