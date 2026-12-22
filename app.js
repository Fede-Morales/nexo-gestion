const $ = selector => document.querySelector(selector)
const paths = {
  home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  sales:'M3 3h2l3 13h11l3-9H6 M10 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0 M20 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0',
  products:'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10 M8 5l9 5',
  clients:'M14 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M3 21v-2q0-4 7-4t7 4v2 M17 4q6 4 0 8 M19 15q3 1 3 6',
  reports:'M4 20v-7m7 7V4m7 16V9',
  guide:'M3 3h8v8H3z M21 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M3 21l4-8 4 8z M14 14h7v7h-7z',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 3q-1 0-1 2 M12 17h.1',
  store:'M3 9l2-6h14l2 6q-3 6-6 0-3 6-6 0-3 6-6 0 M5 12v9h14v-9 M10 21v-6h4v6',
  bell:'M4 17q2-3 2-8a6 6 0 0 1 12 0q0 5 2 8z M10 20q2 3 4 0',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
  menu:'M3 6h18M3 12h18M3 18h18', plus:'M12 4v16M4 12h16', close:'M6 6l12 12M18 6L6 18',
  calendar:'M4 5h16v16H4z M8 3v4m8-4v4M4 10h16', right:'M4 12h16m-6-6 6 6-6 6',
  money:'M21 6H5a2 2 0 0 1 0-4h12v4 M3 4v16h18V6 M21 11h-6v4h6',
  ticket:'M5 3h14v18l-4-3-3 3-3-3-4 3z M9 8h6m-6 5h4',
  download:'M12 3v12m-5-5 5 5 5-5 M4 15v6h16v-6'
}
function icon(key) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" class="icon"><path d="${paths[key]}"/></svg>`
}
document.querySelectorAll('[data-icon]').forEach(el => el.outerHTML = icon(el.dataset.icon))
const pages = {home:'Resumen', sales:'Ventas', products:'Productos', clients:'Clientes', reports:'Reportes', guide:'Guía de estilos'}
$('nav').innerHTML = Object.entries(pages).map(([id,label]) =>
  `${id==='home'?'<small>Menú principal</small>':id==='guide'?'<small>Diseño</small>':''}
   <button data-page="${id}">${icon(id)}${label}</button>`).join('')

const products = [
  ['Auriculares Nova','Audio',48500,24], ['Teclado mecánico','Accesorios',76000,12],
  ['Lámpara Aura','Iluminación',34900,4], ['Parlante Mini','Audio',62500,16],
  ['Soporte de notebook','Accesorios',28500,3], ['Monitor LED 24”','Pantallas',198000,9],
  ['Mouse inalámbrico','Accesorios',22500,30], ['Barra de luz LED','Iluminación',41500,10]
].map(([name,category,price,stock])=>({name,category,price,stock}))
const clients = ['Martina López','Joaquín Díaz','Camila Torres','Santiago Ruiz','Lucía Fernández','Tomás Ríos',
  'Agustina Silva','Benjamín Acosta','Carolina Cano','Matías Pérez','Daniela Castro','Bruno Paz',
  'Julián Ortiz','Valeria Ramos','Lara Molina','Renzo Medina','Emma Suárez','Marco Vidal','Lucas Romero','Sol García']
const colors = ['#4169eb','#19b99a','#ffb64b','#9464ea']
const sales = []
const now = new Date()
const dateAt = age => new Date(now.getFullYear(),now.getMonth(),now.getDate()-age)
const formatted = day => day.toLocaleDateString('es-AR',{day:'2-digit',month:'short'})
const money = n => '$ '+Math.round(n).toLocaleString('es-AR')
const total = rows => rows.reduce((sum,s)=>sum+s.amount,0)
const paid = rows => rows.filter(s=>s.status==='Pagada')
const initials = name => name.split(' ').map(x=>x[0]).join('')
function sale(age, customer, index, units, status, method) {
  const item=products[index]
  sales.unshift({id:`#${1840+sales.length}`,age,customer,item,units,status,method,amount:units*item.price})
}
// Stable sample history, independent of the current inventory.
for(let day=59;day>=0;day--){
  const count=[5,8,5,9,6,4,7,5,6,3,5,4,3,4][day%14]
  for(let j=0;j<count;j++){
    sale(day,clients[(day*7+count-j-1)%(day<7?20:16)],(day*3+j*5)%8,1,
      j===1?'Pendiente':'Pagada',['Tarjeta','Transferencia','Efectivo'][j%3])
  }
}
let page='home', days=7
const newSale=`<button class="primary" data-action="sell">${icon('plus')}Nueva venta</button>`
function period(){
  return `<label class="period">${icon('calendar')}<select aria-label="Período" id="period">
    ${[7,14,30].map(d=>`<option value="${d}" ${d===days?'selected':''}>Últimos ${d} días</option>`).join('')}</select></label>`
}
function metrics(rows){
  const settled=paid(rows)
  return [total(settled),rows.length,new Set(rows.map(s=>s.customer)).size,total(settled)/(settled.length||1)]
}
function cards(current,previous){
  const before=metrics(previous)
  return `<div class="cards">${metrics(current).map((value,i)=>{
    const delta=before[i]?100*(value-before[i])/before[i]:0
    return `<article class="metric panel">
      <div><span class="tile tone${i}">${icon(['money','sales','clients','ticket'][i])}</span>${['Ingresos','Ventas','Clientes únicos','Ticket promedio'][i]}</div>
      <strong>${i===0||i===3?money(value):value}</strong>
      <small><b class="${delta<0?'down':''}">${delta<0?'↘':'↗'} ${Math.abs(delta).toFixed(1).replace('.',',')}%</b> vs. período anterior</small>
    </article>`
  }).join('')}</div>`
}
function chart(){
  const daily=Array.from({length:days*2},(_,i)=>total(paid(sales.filter(s=>s.age===days*2-1-i))))
  const step=Math.ceil(Math.max(...daily)/40000)*10000
  const x=i=>i*600/(days-1)
  const y=v=>200-v*50/step
  function curve(values){
    return values.map((v,i)=>{
      if(!i)return `M0 ${y(v)}`
      const mid=(x(i-1)+x(i))/2
      return `C${mid} ${y(values[i-1])} ${mid} ${y(v)} ${x(i)} ${y(v)}`
    }).join(' ')
  }
  const current=daily.slice(days), line=curve(current)
  const ticks=Array.from({length:5},(_,i)=>i)
  return `<article class="panel graph"><h2>Evolución de ingresos</h2>
    <div class="legend"><span><i></i>Período actual</span><span><i></i>Período anterior</span></div>
    <div class="plot">
      ${ticks.map(i=>`<small style="bottom:${25*i}%">${i?'$'+step*i/1000+'k':'$0'}</small>`).join('')}
      <svg viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="fill" x2="0" y2="1"><stop stop-color="#4169eb" stop-opacity=".23"/><stop offset="1" stop-color="#4169eb" stop-opacity=".01"/></linearGradient></defs>
        ${ticks.map(i=>`<path d="M0 ${50*i}h600" stroke="#dfe5f0" stroke-dasharray="4 4"/>`).join('')}
        <path d="${line} L600 200H0Z" fill="url(#fill)"/>
        <path d="${curve(daily.slice(0,days))}" fill="none" stroke="#9caec9" stroke-width="2" stroke-dasharray="6 5"/>
        <path d="${line}" fill="none" stroke="#4169eb" stroke-width="3" vector-effect="non-scaling-stroke"/>
      </svg>
      ${current.map((v,i)=>{
        const label=formatted(dateAt(days-1-i))
        const title=`${label} · ${money(v)} / anterior: ${money(daily[i])}`
        return `<button class="point" style="left:${x(i)/6}%;top:${y(v)/2}%" aria-label="${title}" data-tip="${title}"></button>
        ${[0,1,2,3,4,5,6].some(t=>Math.round(t*(days-1)/6)===i)?`<span style="left:${x(i)/6}%">${label}</span>`:''}`
      }).join('')}
    </div></article>`
}
function breakdown(rows){
  const groups=[...new Set(products.map(p=>p.category))].map(name=>({
    name,count:rows.filter(s=>s.item.category===name).length
  })).sort((a,b)=>b.count-a.count)
  let offset=0
  const slices=groups.map(({count},i)=>{
    const start=offset
    offset+=100*count/rows.length
    return `${colors[i]} ${start}% ${offset}%`
  })
  return `<article class="panel breakdown"><h2>Ventas por categoría</h2>
    <div class="ring" style="background:conic-gradient(${slices})"><div><strong>${rows.length}</strong>Ventas</div></div>
    <div class="keys">${groups.map(({name,count},i)=>`<span><i style="background:${colors[i]}"></i>${name}<b>${Math.round(100*count/rows.length)}%</b></span>`).join('')}</div></article>`
}
function person(name){
  return `<span class="person"><span class="avatar tone${clients.indexOf(name)%4}">${initials(name)}</span>${name}</span>`
}
function table(headers,rows){
  return `<div class="scroll"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row=>`<tr>${row.map((cell,i)=>`<td data-label="${headers[i]}">${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
}
function transactions(rows){
  return table(['Venta','Cliente','Fecha','Medio de pago','Estado','Total'],rows.map(s=>[
    `<button class="link" data-id="${s.id}">${s.id}</button>`,person(s.customer),formatted(dateAt(s.age)),s.method,
    `<b class="badge ${s.status==='Pendiente'?'pending':''}">${s.status}</b>`,`<strong>${money(s.amount)}</strong>`]))
}
function directory(){
  if(page==='products')return table(['Producto','Categoría','Precio','Stock'],products.map(p=>[
    p.name,p.category,money(p.price),`<b class="badge ${p.stock<5?'pending':''}">${p.stock} unidades</b>`]))
  if(page==='clients')return table(['Cliente','Ventas','Total pagado'],clients.map(name=>{
    const rows=sales.filter(s=>s.customer===name)
    return [person(name),rows.length,money(total(paid(rows)))]
  }))
  return transactions(sales)
}
function guide(){
  return `<section class="panel guide"><h2>Color y jerarquía</h2>
    <div class="swatches">${['#111D35',...colors,'#F5F7FB'].map(c=>`<div><div style="background:${c}"></div>${c}</div>`).join('')}</div>
    <h2>Tipografía</h2><p>Segoe UI, Arial, sans-serif · Títulos de 28 y 18 px · Texto de 14 px · Etiquetas de 12 px</p>
    <h2>Acciones y estados</h2><div class="samples">${newSale}<button disabled>Deshabilitado</button><b class="badge">Pagada</b><b class="badge pending">Pendiente</b></div>
    <h2>Composición</h2><p>Espaciado base de 4 px, tarjetas con radio de 16 px y navegación lateral plegable. En móvil, cada fila pasa a ser una ficha con etiquetas.</p></section>`
}
function render(){
  $('nav').querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.dataset.page===page?'page':'false'))
  const summary=page==='home'||page==='reports'
  const current=sales.filter(s=>s.age<days)
  const previous=sales.filter(s=>s.age>=days&&s.age<days*2)
  const exportButton=`<button class="primary" data-action="export">${icon('download')}Exportar CSV</button>`
  const title=page==='home'?'Resumen general':pages[page]
  document.title=title+' · Nexo'
  $('#main').innerHTML=`<div class="heading"><h1>${title}</h1><div class="actions">${summary?period():''}
    ${page==='reports'?exportButton:page==='home'||page==='sales'?newSale:''}</div></div>`+
    (summary?`${cards(current,previous)}<div class="charts">${chart()}${breakdown(current)}</div>
    <section class="panel"><div class="section-title"><h2>${page==='home'?'Últimas ventas':'Ventas del período'}</h2>
    ${page==='home'?`<button class="link" data-page="sales">Ver todas ${icon('right')}</button>`:''}</div>
    ${transactions(page==='home'?current.slice(0,5):current)}</section>`:
    page==='guide'?guide():`<section class="panel"><div class="section-title"><input id="filter" type="search" placeholder="Filtrar ${title.toLowerCase()}..." aria-label="Filtrar ${title}"></div>${directory()}<p id="empty" hidden>Sin coincidencias.</p></section>`)
}

const dialog=$('dialog')
function modal(title,content){
  dialog.innerHTML=`<div class="section-title"><h2 id="dialog-title">${title}</h2><button data-action="close" aria-label="Cerrar">${icon('close')}</button></div><div class="body">${content}</div>`
  dialog.showModal()
}
function openSale(){
  modal('Nueva venta',`<form>
    <label>Cliente<select name="customer">${clients.map(c=>`<option>${c}</option>`).join('')}</select></label>
    <label>Producto<select name="product">${products.map((p,i)=>`<option value="${i}" ${p.stock?'':'disabled'}>${p.name} · ${money(p.price)}</option>`).join('')}</select></label>
    <label>Cantidad<input name="units" type="number" min="1" value="1" required></label>
    <label>Medio de pago<select name="method"><option>Tarjeta</option><option>Efectivo</option><option>Transferencia</option></select></label>
    <output></output><button class="primary">Registrar venta</button></form>`)
  const form=$('form'), fields=form.elements
  function update(){
    const p=products[fields.product.value]
    fields.units.max=p.stock
    $('output').textContent=`Stock: ${p.stock} · Total: ${money(p.price*Number(fields.units.value))}`
  }
  form.oninput=update
  update()
  form.onsubmit=e=>{
    e.preventDefault()
    const {product,units,customer,method}=fields
    const qty=Number(units.value)
    if(!Number.isInteger(qty)||qty<1||qty>products[product.value].stock)return
    products[product.value].stock-=qty
    sale(0,customer.value,product.value,qty,'Pagada',method.value)
    dialog.close()
    if(page==='guide')page='home'
    render()
    $('#toast').textContent=`Venta ${sales[0].id} registrada · Stock actualizado`
    clearTimeout(openSale.timer)
    openSale.timer=setTimeout(()=>$('#toast').textContent='',3500)
  }
}
function lookup(){
  modal('Buscar en Nexo','<input id="query" type="search" placeholder="Sección, cliente o producto" aria-label="Búsqueda"><div id="results"></div>')
  const items=[...Object.entries(pages),...clients.map(c=>['clients',c]),...products.map(p=>['products',p.name])]
  $('#query').oninput=()=>{
    $('#results').innerHTML=items.filter(([,name])=>matches(name,$('#query').value)).map(([key,name])=>
      `<button data-page="${key}" data-filter="${name===pages[key]?'':name}">${icon(key)}${name}</button>`).join('')||'<p>Sin resultados</p>'
  }
  $('#query').focus()
  $('#query').oninput()
}
function matches(text,query){
  const clean=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').trim()
  return clean(text).includes(clean(query))
}
function filter(){
  const rows=[...document.querySelectorAll('tbody tr')]
  rows.forEach(row=>row.hidden=!matches(row.textContent,$('#filter').value))
  $('#empty').hidden=rows.some(row=>!row.hidden)
}
function download(){
  const rows=sales.filter(s=>s.age<days).map(s=>[s.id,dateAt(s.age).toLocaleDateString('es-AR'),s.customer,s.item.name,s.units,s.status,s.method,s.amount].join(';'))
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob(['\uFEFFVenta;Fecha;Cliente;Producto;Cantidad;Estado;Medio;Total ARS\n'+rows.join('\n')],{type:'text/csv;charset=utf-8'}))
  link.download='nexo-ventas.csv'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
}
function menu(open){
  document.body.classList.toggle('open',open)
  $('#mobile').setAttribute('aria-expanded',open)
}
function welcome(){
  dialog.close()
  modal('Acceso a Nexo',`<div class="welcome"><span class="tile tone0">${icon('store')}</span>
    <h2>Estudio Norte</h2><p>Seleccioná la cuenta de ejemplo para explorar el panel sin ingresar datos personales.</p>
    <button class="primary" data-action="enter">Continuar como Valentina ${icon('right')}</button>
    <small>Demostración sin autenticación real</small></div>`)
}
const actions={
  close:()=>dialog.close(), sell:openSale, search:lookup, export:download,
  welcome, enter:()=>{dialog.close();$('nav [data-page="home"]').click()},
  menu:()=>menu(!document.body.classList.contains('open')),
  profile:()=>modal('Valentina Molina','Administradora · Estudio Norte<br><br>Perfil de demostración<button class="link" data-action="welcome">Ver pantalla de acceso →</button>'),
  about:()=>modal('Nexo Gestión','Prototipo de gestión comercial para Estudio Norte. Los datos son ficticios y los importes están en pesos argentinos. Al recargar se restablece el ejemplo. Los ingresos y el ticket promedio solo incluyen ventas pagadas.'),
  alerts:()=>modal('Stock bajo',products.filter(p=>p.stock<5).map(p=>`<p>${p.name} · ${p.stock} disponibles</p>`).join('')+'<button class="link" data-page="products">Ver inventario →</button>')
}
document.addEventListener('click',event=>{
  const button=event.target.closest('button')
  if(!button)return
  const {action,page:target,id,filter:query}=button.dataset
  if(action)actions[action]()
  if(target){
    dialog.close()
    menu(false)
    page=target
    render()
    if(query){$('#filter').value=query;filter()}
    $('#main').focus()
    window.scrollTo(0,0)
  }
  if(id){
    const s=sales.find(row=>row.id===id)
    modal('Venta '+id,`${person(s.customer)}<p>${formatted(dateAt(s.age))} · ${s.method} · ${s.status}</p><p>${s.units} × ${s.item.name}</p><strong>Total ${money(s.amount)}</strong>`)
  }
})
document.addEventListener('change',e=>{
  if(e.target.id==='period'){days=Number(e.target.value);render();$('#period').focus()}
})
document.addEventListener('input',e=>{if(e.target.id==='filter')filter()})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')menu(false)
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault()
    if(!dialog.open)lookup()
  }
})
render()
