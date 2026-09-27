// UI translations only. Japanese position/move notation is shared by both languages.
const UI_EN={
'Webお試し版':'Web trial','アプリ紹介':'About the app','閉じる':'Close','本の追加はアプリ版のみで提供しています':'Additional books are available only in the app.',
 '詰将棋':'Tsume Shogi','実戦詰':'Practical Mate','棋譜':'Game Records','本の種類':'Book categories','現在、追加できる本はありません。':'No books are currently available to add.',
 '立ち読み':'Sample','実戦詰め　上級':'Practical Mate · Hard','実戦詰め　達人級':'Practical Mate · Master','達人級':'Master',
 '実戦詰め':'Practical Mate','美濃系':'Mino','実戦詰め　美濃系・初級':'Practical Mate · Mino · Easy',
 '読了':'Finished reading',
 '前の':'Previous','次の':'Next',
 '前の未回答の問題':'Previous unanswered puzzle','次の未回答の問題':'Next unanswered puzzle',
 '前の不正解の問題':'Previous incorrect puzzle','次の不正解の問題':'Next incorrect puzzle',
 '前の正解の問題':'Previous correct puzzle','次の正解の問題':'Next correct puzzle',
 '1手詰め　初級':'1-Move Tsume · Easy','1手詰め　中級':'1-Move Tsume · Medium','1手詰め　上級':'1-Move Tsume · Hard',
 '初級':'Easy','中級':'Medium','上級':'Hard',
 '初級の購入後':'After purchasing Easy','中級の購入後':'After purchasing Medium',
 '3手詰め　初級':'3-Move Tsume · Easy','3手詰め　中級':'3-Move Tsume · Medium','3手詰め　上級':'3-Move Tsume · Hard',
 '書庫':'Archive','アーカイブ':'Archive','復帰':'Return','書庫に本はありません。':'No archived books.',
 '本棚':'Library','この本':'This book','前の問題':'Previous','次の問題':'Next','次の赤いマス':'Next red',
 '説明書':'Manual','開く':'Open','本を追加':'Add books','購入する':'Buy','購入を復元':'Restore purchases','未解放':'Locked',
 '続き':'Continue','クリア':'Clear','自己採点':'Self-assessment','正解':'Correct','不正解':'Incorrect','未回答':'Unanswered',
 '1冊81問':'81 puzzles per volume','81問':'81 puzzles','すべての本が本棚にあります。':'All books are in your library.',
 '画面試作：購入操作を体験できます。課金は発生しません。':'Prototype: purchases are simulated. You will not be charged.',
 '81問、すべて緑になりました。':'All 81 squares are green.','次の周回は、白い81マスから。':'The next round starts with 81 white squares.',
 '購入済みの本を確認しました。':'Your purchased books have been checked.',
 '進捗を保存できません。この画面を閉じると失われます。':'Progress could not be saved. It will be lost when you close this page.',
 'アプリのナビゲーション':'App navigation','画面の移動':'Navigation','問題の操作':'Puzzle controls','本の操作':'Book controls',
 '81問の進捗':'Progress through 81 puzzles','出題に戻る':'Back to puzzle','説明書を開く':'Open Manual',
 '購入のシミュレーション':'Simulated purchase','この本を本棚に追加します。':'Add this book to your library.',
 '実際の請求は発生しません。':'You will not be charged.','購入を体験する':'Simulate purchase','キャンセル':'Cancel',
 '画面設計・状態プレビュー':'Design · State preview','保存した状態':'Saved state','初期状態':'Initial state',
 '0周目・取り組み中':'Round 0 · In progress','1周目・ブロンズ':'Round 1 · Bronze','赤いマスの解き直し':'Review red squares','周回クリアまであと1問':'One puzzle left in this round',
 '2周目・シルバー':'Round 2 · Silver','3周目・ゴールド':'Round 3 · Gold','4周目・ゴールド':'Round 4 · Gold','5周目・ゴールド':'Round 5 · Gold',
 'プレビュー中の操作は保存しません。':'Changes made in preview mode are not saved.'
};
function uiText(text){
 if(languageSelect.value!=='en')return text;
 const volume={'一':1,'二':2,'三':3};
 if(UI_EN[text])return UI_EN[text];
 return text
  .replace(/^(\d+)手詰め　?(初級|中級|上級)$/,(_,n,v)=>`${n}-Move Tsume · ${UI_EN[v]}`)
  .replace(/^(\d+)手詰め　?第([一二三])巻$/,(_,n,v)=>`${n}-Move Tsume · Vol. ${volume[v]}`)
  .replace(/^第([一二三])巻の購入後$/,(_,v)=>`After purchasing Vol. ${volume[v]}`)
  .replace(/^第([一二三])巻$/,(_,v)=>`Vol. ${volume[v]}`)
  .replace(/^(\d+)手詰め$/,'$1-Move Tsume')
  .replace(/^(\d+)周目クリア！$/,'Round $1 complete!')
  .replace(/^(\d+)周目を始める$/,'Start round $1')
  .replace(/^(\d+)周目$/,'Round $1')
  .replace(/^問題 /,'Puzzle ')
  .replace(/^(正解|不正解|未回答) (\d+)$/,(_,s,n)=>`${UI_EN[s]} ${n}`)
  .replace(/ (正解|不正解|未回答)$/,(_,s)=>` ${UI_EN[s]}`)
  .replace(/を開く$/,' · Open');
}
function uiMarkup(html){
 if(languageSelect.value!=='en')return html;
 // Translate complete UI text nodes/labels, never substitute inside a kifu string.
 return html.replace(/>([^<>]+)</g,(_,text)=>'>'+uiText(text)+'<')
  .replace(/aria-label="([^"]*)"/g,(_,text)=>'aria-label="'+uiText(text)+'"');
}
function notationHelp(){
 const group=(title,rows)=>'<section class="help-section"><h3>'+title+'</h3><dl class="help-pairs">'+rows.map(([ja,en])=>'<div><dt lang="ja">'+ja+'</dt><dd>'+en+'</dd></div>').join('')+'</dl></section>';
 const gameHelp=typeof state!=='undefined'&&state.selectedKind==='denryu';
 return (gameHelp?'<p class="help-reading-hint">Tap a move, a band label, or ☗ / ☖ to see its Japanese pronunciation and English meaning.</p>'+group('Game records', [['☗','first player'],['☖','second player'],['初手','First move'],['二〇手目','Move 20'],['四〇手目…','Move 40, …']]):'<p class="help-reading-hint">Tap notation in a puzzle or solution to open a dialog with its Japanese pronunciation and English meaning.</p>'+group('Position & solution',[
 ...(typeof book==='function'&&book()?.series==='jissen'?[['後手番','Second player'],['後手持駒','Second player’s hand'],['先手番','First player'],['先手持駒','First player’s hand'],['☗','first player'],['☖','second player']]:[['玉方・☖','Defender'],['攻め方・☗','Attacker']]),...(typeof book==='function'&&book()?.series==='jissen'?[]:[['持ち駒','Attacker’s hand']]),['なし','None'],['解答','Main solution'],['変化一…','Variation 1, …']]))+
 '<div class="help-coordinates"><div class="help-digit-grid">'+'一二三四五六七八九'.split('').map((kanji,i)=>'<div class="help-digit"><span lang="ja">'+kanji+'</span><span>'+(i+1)+'</span></div>').join('')+'</div><span class="help-ten">一〇 = 10</span></div>'+
 group('Pieces',[
 ['玉・王','King'],['金','Gold'],['飛・竜','Rook / promoted'],['角・馬','Bishop / promoted'],['銀・成銀','Silver / promoted'],['桂・成桂','Knight / promoted'],['香・成香','Lance / promoted'],['歩・と','Pawn / promoted']])+
 group('Move notation',[
 ['上','Forward'],['引','Backward'],['寄','Sideways'],['直','From just behind'],['右・左','Right / left piece'],['同','Same destination'],['成・不成','Promote / do not promote'],['打','Drop from hand'],...(gameHelp?[]:[['合駒','All legal blocks'],['他合駒','Other blocks']])])+
 '<p class="help-footnote">Read ↓ then ←. Directions: moving side; 上/引 include diagonals.'+(gameHelp?'':' 他合駒 excludes types already listed.')+'</p>';
}
function englishManual(){return `<article class="manual-content" aria-labelledby="manual-topic">
<h2 id="manual-topic">About Mind\'s Eye Shogi</h2>
<p>Train yourself to read shogi notation and picture the position in your mind. Tsume puzzles and game records use notation throughout, without board diagrams.</p>
<h2 class="manual-next-topic">How to play tsume puzzles</h2>
<section><h3>Open a book</h3><p>Select a book in the Library, then tap a square in its 9×9 grid. Continue opens the first white square, or the first red square when none are white.</p><p>Puzzles run down each column from the top right: １一 → １二 → … → １九 → ２一. The web trial includes 3-Move Tsume · Easy and the first Denryu-sen volume for free. You can sample four puzzles from paid puzzle books. Additional books are available in the app.</p></section>
<section><h3>Solve a puzzle</h3><p>Read each notation entry from top to bottom, and the columns from right to left. 玉方 lists the defending pieces, 攻め方 the attacking pieces, and 持ち駒 the attacker’s pieces in hand.</p><p>Once you have worked out the moves, tap Answer. In standard tsume puzzles, ☗ marks an attacking move and ☖ a defending move. Tap Puzzle to return to the starting position.</p></section>
<section><h3>Mark your result</h3><p>Select ○ Correct or × Incorrect to save your result and move to the next puzzle. Green means correct, red incorrect, and white unanswered. Clear removes your mark without advancing.</p></section>
<section><h3>Complete a round</h3><p>Work through all 81 puzzles. When no white squares remain, Next red takes you to a puzzle to review. A round is complete when every square is green.</p><p>You start at round 0, with no badge. Start the next round to reset all squares to white. Badges are bronze for round 1, silver for round 2, and gold from round 3 onward.</p></section>
<section><h3>Navigate</h3><p>Library returns to your books. This book opens the current book’s 81 squares. Previous and Next move between puzzles.</p></section>
<h2 class="manual-next-topic">Reading Japanese notation</h2>
<section><h3>Coordinates and variations</h3><p>The notation stays Japanese in both languages. Files are numbered 1–9 from right to left; ranks run 一–九 from top to bottom, viewed from the first player’s side (the attacker in tsume puzzles). Each entry gives the file, rank, and piece. Hand entries give the piece and, when needed, its quantity.</p><p>Move numbers count each side’s move separately. Variations omit only the opening moves shared with the preceding line. Empty columns inherit those moves; read the rest from the first changed move. 一〇 means 10 in variation labels.</p><p>Direction qualifiers are viewed from the side making that move. 打 is omitted when a drop cannot be confused with a board move. 合駒 and 他合駒 group interpositions with the same continuation.</p></section>
<h2 class="manual-next-topic">Tsume puzzle rules</h2>
<section><h3>Basics</h3><ul><li>The attacker gives check on every move. The defender must escape check, and every legal defense must still lead to mate.</li><li>The defender chooses the longest resistance and may use all remaining pieces except kings, after accounting for the board and the attacker’s hand.</li><li>Normal shogi prohibitions apply, including two unpromoted pawns on one file and pawn-drop mate.</li><li>Futile interpositions are omitted as entire branches: the checking piece can capture the interposed piece and mate, or leave no defense except another such interposition. Alternative captures do not restore that branch.</li></ul></section>
<section><h3>Solutions and variations</h3><ul><li>For equal-length lines, the main solution leaves no pieces in the attacker’s hand. Shorter variations and equal-length variations with pieces left in hand are allowed.</li><li>Equal-length variations with no pieces left in hand are allowed only when they diverge within the final two moves.</li><li>Puzzles with a longer defensive variation that leaves pieces in hand are excluded.</li><li>An alternative mating attack on the first or an intermediate move makes a puzzle ineligible, even if it takes longer. Multiple mating moves on the final move are allowed in puzzles of three moves or more. One-move puzzles have a unique mating move.</li></ul></section>
<h2 class="manual-next-topic">How tsume puzzles and books are made</h2>
<section><h3>Source</h3><p>We use the <a href="https://yaneuraou.yaneu.com/2020/12/25/christmas-present/" target="_blank" rel="noopener noreferrer">five-million-position dataset released by YaneuraOu</a>, extracted from engine self-play: approximately one million positions each for 3, 5, 7, 9, and 11 moves.</p><p>The source dataset is freely usable; its publisher states that no copyright is claimed.</p></section>
<section><h3>Remove unnecessary pieces</h3><p>The source positions come from games and contain pieces unrelated to the mate. We remove pieces that can be omitted while preserving the mate, keeping the position focused.</p><p>After each removal, we solve the position again and check that its shortest mate length is unchanged. Removed pieces are unpromoted and transferred to the defender’s hand, except kings.</p></section>
<section><h3>Select puzzles</h3><p>We exclude positions that do not meet the rules, have alternative mating attacks or other defects, or could not be conclusively verified.</p></section>
<section><h3>Prepare solutions</h3><p>We check defensive replies and final mating moves. Futile interpositions are omitted as whole branches; interpositions with the same continuation are grouped together.</p></section>
<section><h3>One-move puzzles</h3><p>We derive one-move puzzles from the final positions of longer puzzles that were not selected. Each new position is checked independently for a unique mating move, meaningful alternatives, unnecessary pieces, and similarity.</p></section>
<section><h3>Three difficulty levels</h3><p>We create 243 puzzles for each mate length. We then order them by difficulty and divide them into three books: Easy, Medium, and Hard, with 81 puzzles each.</p></section>
<section><h2>Game records</h2><p>These books contain games from the Denryu-sen final league. Game records from the first tournament are provided free of charge. For the second through sixth Denryu-sen tournaments, the two games between each pair of teams are split into Game 1 and Game 2 volumes.</p><p>Tap a matchup in the cover table to open its game. Mark it as finished to reveal its result, or use Clear to mark it unread. Open a forfeited game to view its result.</p><p>Source: <a href="https://denryu-sen.jp/denryusen/dr6_production/dr1_live.php" target="_blank" rel="noopener noreferrer">Official Denryu-sen game records</a></p>
<p>The organizers generally allow free use of Denryu-sen game records. On the <a href="https://denryu-sen.jp/p/kifuuse/" target="_blank" rel="noopener noreferrer">official game record usage page</a>, click “⇒登録フォーム” (registration form) near the top to reveal “Ｑ．棋譜利用の条件は何ですか？” (What are the conditions for using game records?).</p>
</section>
<section><h2>Practical Mate</h2><p>These books contain mating positions from Denryu-sen games with recognizable remnants of castles. Each book has 81 puzzles, in Hard and Master levels.</p><p>Find a mate from an actual game position. Each puzzle identifies the source, the move reached, and whether you play first or second. All pieces and both hands stay as in the game.</p><p>Keep giving check and force mate against every defensive reply. Other mating solutions and unused pieces in hand are allowed.</p></section>
<section><h2 class="donation-heading">Donations${denryuSeal()}</h2><p>Denryu-sen is a tournament where shogi AIs compete. Mind’s Eye Shogi supports Denryu-sen’s efforts to advance AI through tournaments and outreach.</p><p>We donate 50% of sales of books bearing the “電竜” (Denryu) stamp to Denryu-sen.</p><p>Sales and donation records are published on the <a href="https://tappoy.com/minds-eye-tsume-shogi/en.html#denryu-donations" target="_blank" rel="noopener noreferrer">official Mind’s Eye Shogi website</a>. Donations are made when the amount set aside reaches ¥100,000.</p></section>
<section><h2>Version history</h2><ul><li><code>2026-09-24</code> <code>v1.0</code>: Initial release</li></ul></section>
<p class="manual-copyright">© 2026 TAPPOY G.K.</p>
</article>`;}

// Read a position entry as coordinates + a piece, or a hand entry as piece + count.
const READING_WORDS={
 '後手番':['goteban','second player','ごてばん'],'先手番':['senteban','first player','せんてばん'],
 '後手持駒':['gote mochigoma','second player’s hand','ごてもちごま'],'先手持駒':['sente mochigoma','first player’s hand','せんてもちごま'],
 '玉方持駒':['gyokukata mochigoma','defender’s hand','ぎょくかたもちごま'],
 '初手':['shote','first move','しょて'],
 '☗':['sente','attacker','せんて'],'☖':['gote','defender','ごて'],
 '解答':['kaito','solution','かいとう'],'変化':['henka','variation','へんか'],
 '同':['do','same square','どう'],'成':['naru','promote','なる'],'不成':['narazu','do not promote','ならず'],
 '打':['utsu','drop','うつ'],'右':['migi','right piece','みぎ'],'左':['hidari','left piece','ひだり'],
 '上':['agaru','forward','あがる'],'引':['hiku','backward','ひく'],'寄':['yoru','sideways','よる'],
 '直':['sugu','from just behind','すぐ'],'合駒':['aigoma','all legal blocks','あいごま'],'他合駒':['hoka aigoma','other blocks','ほかあいごま'],
 '玉':['gyoku','king','ぎょく'],'王':['o','king','おう'],
 '飛':['hi','rook','ひ'],'竜':['ryu','promoted rook','りゅう'],
 '角':['kaku','bishop','かく'],'馬':['uma','promoted bishop','うま'],
 '金':['kin','gold','きん'],'銀':['gin','silver','ぎん'],
 '桂':['kei','knight','けい'],'香':['kyo','lance','きょう'],'歩':['fu','pawn','ふ'],
 '成銀':['narigin','promoted silver','なりぎん'],'成桂':['narikei','promoted knight','なりけい'],
 '成香':['narikyo','promoted lance','なりきょう'],'と':['to','promoted pawn','と'],
 'なし':['nashi','none','なし'],'玉方':['gyokukata','defender','ぎょくかた'],
 '攻め方':['semekata','attacker','せめかた'],'持ち駒':['mochigoma','pieces in hand','もちごま']
};
const NUMBER_READINGS=[['zero','zero','ゼロ'],['ichi','one','いち'],['ni','two','に'],['san','three','さん'],['yon','four','よん'],['go','five','ご'],['roku','six','ろく'],['nana','seven','なな'],['hachi','eight','はち'],['kyu','nine','きゅう'],['ju','ten','じゅう'],['juichi','eleven','じゅういち'],['juni','twelve','じゅうに'],['jusan','thirteen','じゅうさん'],['juyon','fourteen','じゅうよん'],['jugo','fifteen','じゅうご'],['juroku','sixteen','じゅうろく'],['junana','seventeen','じゅうなな'],['juhachi','eighteen','じゅうはち']];
function readingParts(text){
 const normalized=text.normalize('NFKC').replaceAll('龍','竜');
 const band=normalized.match(/^([〇一二三四五六七八九]+)手目$/);
 if(band){
  const n=Number([...band[1]].map(c=>'〇一二三四五六七八九'.indexOf(c)).join(''));
  const pronounce=(value)=>{
   if(value<19)return [NUMBER_READINGS[value][0],NUMBER_READINGS[value][2]];
   if(value<100){const t=Math.floor(value/10),u=value%10;return [(t===1?'':NUMBER_READINGS[t][0])+'ju'+(u?NUMBER_READINGS[u][0]:''),(t===1?'':NUMBER_READINGS[t][2])+'じゅう'+(u?NUMBER_READINGS[u][2]:'')];}
   const h=Math.floor(value/100),r=value%100,tail=r?pronounce(r):['',''];
   const hundreds={1:['hyaku','ひゃく'],3:['sanbyaku','さんびゃく'],6:['roppyaku','ろっぴゃく'],8:['happyaku','はっぴゃく']};
   const prefix=hundreds[h]||[NUMBER_READINGS[h][0]+'hyaku',NUMBER_READINGS[h][2]+'ひゃく'];
   return [prefix[0]+tail[0],prefix[1]+tail[1]];
  };
  const [roman,ja]=pronounce(n);
  return [{text:normalized,roman:roman+' te me',en:'Move '+n,ja:ja+'てめ'}];
 }

 const tokens=[];
 const head=normalized.match(/^変化([〇一二三四五六七八九]+)$/);
 if(head){tokens.push('変化',head[1]);}
 else{
  let rest=normalized;
  const number=rest.match(/^([☗☖]?)([1-9])([一二三四五六七八九])/);
  if(number){if(number[1])tokens.push(number[1]);tokens.push(number[2],number[3]);rest=rest.slice(number[0].length);}
  const words=Object.keys(READING_WORDS).sort((a,b)=>b.length-a.length);
  while(rest){
   const word=words.find(w=>rest.startsWith(w));
   if(word){tokens.push(word);rest=rest.slice(word.length);continue;}
   const count=rest.match(/^([〇一二三四五六七八九十]+|[0-9]+)/);
   if(count){tokens.push(count[0]);rest=rest.slice(count[0].length);continue;}
   throw new Error('Unknown notation: '+rest);
  }
 }
 return tokens.map(token=>{
  let number=/^[0-9]+$/.test(token)?Number(token):'一二三四五六七八九'.includes(token)&&token.length===1?'一二三四五六七八九'.indexOf(token)+1:null;
  if(token.startsWith('十'))number=10+(token.length===1?0:'一二三四五六七八九'.indexOf(token[1])+1);
  if(/^[〇一二三四五六七八九]+$/.test(token))number=Number([...token].map(c=>'〇一二三四五六七八九'.indexOf(c)).join(''));
  let meaning=number!==null?NUMBER_READINGS[number]:READING_WORDS[token];
  if(!meaning&&number>=20&&number<100){const tens=Math.floor(number/10),unit=number%10;meaning=[NUMBER_READINGS[tens][0]+'ju'+(unit?NUMBER_READINGS[unit][0]:''),['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'][tens]+(unit?'-'+NUMBER_READINGS[unit][1]:''),NUMBER_READINGS[tens][2]+'じゅう'+(unit?NUMBER_READINGS[unit][2]:'')];}

  if(!meaning)throw new Error('Unknown notation token: '+token);
  return {text:token,roman:meaning[0],en:meaning[1],ja:meaning[2]};
 });
}
function readingHTML(text){
 const parts=readingParts(text);
 if(typeof state!=='undefined'&&(state.selectedKind==='denryu'||(typeof book==='function'&&book()?.series==='jissen')))for(const part of parts){if(part.text==='☗')part.en='first player';if(part.text==='☖')part.en='second player';}
 return '<table class="reading-table"><tbody>'+['text','roman','en'].map((key,i)=>'<tr class="reading-row-'+i+'">'+parts.map(part=>'<td lang="'+(i===0||key==='ja'?'ja':key==='roman'?'ja-Latn':'en')+'">'+escapeHTML(part[key])+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
