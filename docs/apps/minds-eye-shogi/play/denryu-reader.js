// Prototype reader. The official source archive remains the original record.
let denryuGameId=null;
let denryuTraversalStart=0;
document.addEventListener('click',event=>{
 const cell=event.target.closest('button[data-game-cell]');
 if(cell)denryuTraversalStart=Number(cell.dataset.gameCell);
},true);
const DENRYU_BOOKS=[DENRYU_FIRST_BOOK,...DENRYU_PAID_BOOKS];
function denryuBook(){return DENRYU_BOOKS.find(b=>b.id===state.denryuBookId)||DENRYU_BOOK;}
function selectDenryuBook(id){if(!state.owned.includes(id)||!DENRYU_BOOKS.some(b=>b.id===id))return;rememberDenryuScroll();state.denryuBookId=id;denryuGameId=null;denryuAction('denryu');}
function denryuText(ja,en){return languageSelect.value==='en'?en:ja;}
function denryuTitle(book=denryuBook()){return denryuText(book.title,book.titleEn);}
function denryuProgress(){if(denryuBook().id===DENRYU_BOOK.id)return state.denryu??={read:[],scroll:{},last:null};state.denryuBooks??={};return state.denryuBooks[denryuBook().id]??={read:[],scroll:{},last:null};}
function denryuComplete(){return denryuBook().games.every(g=>denryuProgress().read.includes(g.id));}
function denryuSpineTitle(book){return denryuText('電竜戦'+String(book.tournament).replace(/\d/g,d=>'０１２３４５６７８９'[Number(d)]),'Denryu-sen '+book.tournament);}
function denryuLeague(book){return denryuText(book.tournament<=4?'A級リーグ':'決勝リーグ',book.tournament<=4?'A-Class League':'Final League');}
function denryuEdition(book){return book.free?'':denryuText((book.edition===1?'１':'２')+'本目','Game '+book.edition);}
function denryuSpine(book){return '<article class="book-spine denryu-spine has-actions"><button class="spine-open" data-denryu-book="'+book.id+'" aria-label="'+denryuTitle(book)+'"><span class="spine-title-block"><span class="spine-title">'+denryuSpineTitle(book)+'</span></span><span class="spine-league">'+denryuLeague(book)+'</span><span class="spine-edition">'+denryuEdition(book)+'</span></button>'+transferButton(book.id)+'</article>';}
function denryuCover(){
 const p=denryuProgress(),names=denryuBook().players;
 let table='<table class="league"><thead><tr><th></th>'+names.map((_,i)=>'<th scope="col">'+(i+1)+'</th>').join('')+'</tr></thead><tbody>';
 names.forEach((name,i)=>{
  table+='<tr><th scope="row">'+(i+1)+'</th>';
  names.forEach((other,j)=>{
   if(i===j){table+='<td class="league-self">—</td>';return;}
   const g=denryuBook().games.find(g=>[g.black,g.white].includes(name)&&[g.black,g.white].includes(other));
   if(!g){table+='<td title="'+denryuText('棋譜なし','Record unavailable')+'">－</td>';return;}
   const read=p.read.includes(g.id),winner=g.winner==='black'?g.black:g.winner==='white'?g.white:null;
   const result=read?(winner?(winner===name?(g.resultType==='forfeit'?'□':'○'):(g.resultType==='forfeit'?'■':'●')):'△'):'';
   table+='<td><button data-game="'+g.id+'" data-game-cell="'+(i*names.length+j)+'" class="'+(read?'league-read':'')+'" aria-label="'+escapeHTML(name+' / '+other)+(read?' '+result:'')+'">'+result+'</button></td>';
  });table+='</tr>';
 });
 table+='</tbody></table>';
 return heading(denryuTitle())+table+'<ol class="league-players">'+names.map(n=>'<li>'+escapeHTML(n)+'</li>').join('')+'</ol><section class="problem-dock book-donation-dock">'+denryuSeal()+button(denryuComplete()?'読了':'続き','denryu-resume','round-action resume-book',denryuComplete()?'disabled':'')+'</section>';
}
function denryuEnding(g){
 if(languageSelect.value==='ja')return g.ending;
 if(g.resultType==='forfeit')return g.black+' wins by default ('+g.white+' forfeits).';
 const count=g.ending.match(/まで、(\d+)手/)?.[1]||g.moves.length;
 if(!g.winner)return 'After '+count+' moves, '+(g.ending.includes('千日手')?'repetition.':'draw.');
 return 'After '+count+' moves, '+(g.winner==='black'?'the first player':'the second player')+' wins'+(g.ending.includes('入玉宣言')?' by entering-king declaration':'')+'.';
}
function denryuReader(){
 const g=denryuBook().games.find(g=>g.id===denryuGameId);let bands='';
 for(let start=0;start<g.moves.length;start+=20){
  const label=start===0?'初手':String(start).replace(/\d/g,d=>'〇一二三四五六七八九'[Number(d)])+'手目';
  bands+='<section class="game-band-group"><p class="kifu-label game-band-label">'+notationContent(label)+'</p><ol class="game-band" start="'+(start+1)+'">';
  g.moves.slice(start,start+20).forEach((move,i)=>{
   const symbol=move;
   bands+='<li class="game-move" data-ply="'+(start+i+1)+'"><span class="game-symbol">'+notationContent(((start+i)%2===0?'☗':'☖')+symbol)+'</span>'+'</li>';
  });bands+='</ol></section>';
 }
 return bands+'<p class="game-ending">'+escapeHTML(denryuEnding(g))+'</p>'+denryuReadingControls(g.id);
}
function denryuGameHeader(){const g=denryuBook().games.find(g=>g.id===denryuGameId);
 return '<header class="game-heading"><p>'+denryuTitle()+' · '+denryuText(g.round+'回戦','Round '+g.round)+'</p><h1 id="screen-title" tabindex="-1">'+notationContent('☗')+' '+(denryuBook().players.indexOf(g.black)+1)+'. '+escapeHTML(g.black)+'<br>'+notationContent('☖')+' '+(denryuBook().players.indexOf(g.white)+1)+'. '+escapeHTML(g.white)+'</h1></header>';
}
function denryuReadingControls(id){
 const read=denryuProgress().read.includes(id);
 const circle='<svg class="grade-icon" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="13"/></svg>';
 const eraser='<svg class="grade-icon" viewBox="0 0 40 40" aria-hidden="true"><path d="m8 23 15-15a3 3 0 0 1 4 0l7 7a3 3 0 0 1 0 4L19 34h-7l-4-4a5 5 0 0 1 0-7Zm8-8 14 14M19 34h16"/></svg>';
 return '<section class="problem-dock"><div class="self-report denryu-report">'+button(circle+'<span>'+denryuText('読了','Finished reading')+'</span>','denryu-finish','grade green','aria-pressed="'+read+'"')+button(eraser+'<span>'+denryuText('クリア','Clear')+'</span>','denryu-clear','clear grade-clear',read?'':'disabled')+'</div></section>';
}
function rememberDenryuScroll(){if(currentScreen==='game'&&denryuGameId){denryuProgress().scroll[denryuGameId]=document.querySelector('.page-body')?.scrollTop||0;save();}}
function openDenryuGame(id){if(!state.owned.includes(denryuBook().id)||!denryuBook().games.some(g=>g.id===id))return;currentScreen='denryu';state.selectedKind='denryu';denryuGameId=id;denryuProgress().scroll={};denryuProgress().last=id;save();showScreen('game',{focus:true});}
function denryuOrderedGames(start=0){
 const order=[],seen=new Set();
 const players=denryuBook().players,count=players.length*players.length;
 for(let offset=0;offset<count;offset++){
  const cell=(start+offset)%count,row=players[Math.floor(cell/players.length)],column=players[cell%players.length];
  if(row===column)continue;
  const game=denryuBook().games.find(g=>[g.black,g.white].includes(row)&&[g.black,g.white].includes(column));
  if(game&&!seen.has(game.id)){seen.add(game.id);order.push(game);}
 }
 return order;
}
function denryuNeighbor(direction){
 const games=denryuOrderedGames(denryuTraversalStart),read=denryuProgress().read;
 const unread=games.some(g=>!read.includes(g.id)),index=games.findIndex(g=>g.id===denryuGameId);
 if(index<0)return null;
 for(let step=1;step<games.length;step++){
  const game=games[(index+direction*step+games.length)%games.length];
  if(!unread||!read.includes(game.id))return game.id;
 }
 return null;
}
function denryuNavigation(){
 const unread=denryuBook().games.some(g=>!denryuProgress().read.includes(g.id));
 const square='<span class="nav-square '+(unread?'white':'green')+'" aria-hidden="true"></span>';
 return [-1,1].map(direction=>button((direction<0?'前の':'次の')+square,direction<0?'denryu-prev':'denryu-next','',
  (currentScreen!=='game'||!denryuNeighbor(direction)?'disabled ':'')+'aria-label="'+denryuText((direction<0?'前の':'次の')+(unread?'未読':'読了')+'の棋譜',(direction<0?'Previous':'Next')+(unread?' unread':' read')+' game')+'"')).join('');
}
function denryuAction(name){
 if(name==='denryu-prev'||name==='denryu-next'){const id=denryuNeighbor(name==='denryu-prev'?-1:1);if(currentScreen==='game'&&id)openDenryuGame(id);return true;}
 if(name==='denryu'){state.selectedKind='denryu';save();showScreen('denryu',{focus:true});return true;}
 if(name==='denryu-resume'){if(denryuComplete())return true;denryuTraversalStart=0;const p=denryuProgress();openDenryuGame(denryuOrderedGames().find(g=>!p.read.includes(g.id)).id);return true;}
 if(name==='denryu-clear'){
  if(currentScreen!=='game')return true;
  const p=denryuProgress();p.read=p.read.filter(id=>id!==denryuGameId);p.last=denryuGameId;save();showScreen('game');return true;
 }
 if(name==='denryu-finish'){
  if(currentScreen!=='game')return true;
  const p=denryuProgress();if(!p.read.includes(denryuGameId))p.read.push(denryuGameId);
  if(denryuComplete()){save();showScreen('denryu',{focus:true});}
  else {save();openDenryuGame(denryuNeighbor(1));}
  return true;
 }

 return false;
}

function fitDenryuCover(){
 const page=document.querySelector('.denryu-cover');if(!page)return;
 const table=page.querySelector('.league');if(!table)return;
 const style=getComputedStyle(page);
 const spacing=parseFloat(style.paddingTop)+parseFloat(style.paddingBottom)+parseFloat(style.rowGap)*3;
 const others=[...page.children].filter(e=>e!==table).reduce((total,e)=>{const css=getComputedStyle(e);return total+e.getBoundingClientRect().height+(e.classList.contains('problem-dock')?0:parseFloat(css.marginTop))+parseFloat(css.marginBottom);},0);
 const size=Math.max(0,Math.floor(Math.min(page.clientWidth,page.clientHeight-spacing-others)));
 table.style.width=size+'px';table.style.height=size+'px';table.style.setProperty('--league-cell',Math.max(0,(size-(denryuBook().players.length+1))/(denryuBook().players.length+1))+'px');
}

function denryuShopBook(book){
 const league=denryuLeague(book),title=denryuTitle(book),start=title.indexOf(league);
 const lines=[title.slice(0,start).trim(),title.slice(start).trim()].filter(Boolean);
 const coverLeague=denryuText(book.tournament<=4?'A級<br>リーグ':'決勝<br>リーグ',book.tournament<=4?'A-Class<br>League':'Final<br>League');
 return '<article class="shop-book denryu-shop-book"><div class="mini-cover denryu-mini-cover" aria-hidden="true"><span>'+denryuSpineTitle(book)+'</span><strong>'+coverLeague+'</strong><span>'+denryuEdition(book)+'</span>'+denryuSeal()+'</div><div class="denryu-shop-description"><h2>'+lines.map(line=>'<span>'+escapeHTML(line)+'</span>').join(' ')+'</h2><p>'+(book.gameCount??book.games.length)+denryuText('局',' games')+'</p>'+button('<span>購入する</span>','purchase','purchase','data-id="'+book.id+'"')+'</div></article>';
}
