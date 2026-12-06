const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* ---------- text ---------- */
const T={
en:{n_convert:"Convert",n_download:"Download",n_tools:"Tools",n_library:"Library",n_settings:"Settings",
c_t:"Convert files",c_s:"Change a file into a different format. Your original file is never changed.",c1:"Choose your files",drop_t:"Drop files here, or",browse:"Choose files",
c2:"Convert to",c2_h:"Pick the format you want.",c3:"Options",nocommon:"These files have no format in common. Choose one type of file at a time.",
o_img_q:"Image quality",o_img_q_h:"Lower quality makes the file smaller but loses some detail. High is right for most photos.",q_max:"Maximum",q_high:"High",q_med:"Medium",q_small:"Small file",
o_img_s:"Image size",o_img_s_h:"Width is how many pixels across the picture is. The height adjusts to match, so the picture is never stretched.",s_orig:"Keep original size",s_w:"{n} px wide",s_cus:"Custom width",s_ph:"Width in pixels, e.g. 1000",
o_aud_q:"Audio quality",o_aud_q_h:"kbps is how much data each second of sound uses. Higher sounds better but makes a bigger file. It can't go above the quality of the original. FLAC and WAV are lossless, so this doesn't apply to them.",abr_best:"Best (320 kbps)",
o_vid_q:"Video quality",o_vid_q_h:"Higher quality keeps more detail and makes a bigger file.",v_high:"High (large file)",v_bal:"Balanced",v_small:"Small file",
o_vid_s:"Video size",o_vid_s_h:"The number is the picture height in pixels. 1080p is Full HD, 720p is HD.",h_orig:"Keep original size",go_fmt:"Convert to {f}",nofile:"No files chosen yet.",
d_t:"Download from a link",d_s:"Paste a link from almost any site. Best quality is the default.",d_ph:"Paste a link here",video:"Video",audio:"Audio only",quality:"Video quality",format:"Format",daq:"Audio quality",
playlist:"Whole playlist",subs:"Subtitles",d_go:"Download",rights:"Only download what you have the right to save. Site terms and copyright still apply.",best:"Best available",
t_t:"Tools",t_s:"Quick fixes for files you already have.",tool:"Tool",tl_trim:"Trim video or audio",tl_comp:"Shrink video size",tl_merge:"Merge PDFs",
th_trim:"Cut out a section of a video or audio file. Times look like 1:30.",th_comp:"Re-encodes the video so the file takes less space.",th_merge:"Joins several PDFs into one, in the order you select them.",start:"Start (e.g. 0:30)",end:"End (empty = until the end)",files:"Files",run:"Run",
l_t:"Library",l_s:"Everything you've converted or downloaded this session.",empty:"Nothing yet. Convert or download something.",save:"Save file",folder:"Show in folder",remove:"Remove",
queued:"Waiting",running:"Working",done:"Done",error:"Failed",ready:"Ready",left:"left",processing:"Finishing up…",
s_t:"Settings",s_s:"Change how GrabConvert looks and works.",localonly:"Change these settings on the computer that runs GrabConvert.",
g_look:"Appearance",g_files:"Saving files",g_dl:"Download defaults",g_lang:"Language",g_maint:"Maintenance",
theme:"Theme",theme_d:"Dark, light, or the same as your computer.",th_dark:"Dark",th_light:"Light",th_sys:"Match system",
accent:"Accent color",accent_d:"Used for buttons and highlights.",size:"Text size",size_d:"Makes everything larger or smaller.",sz_s:"Small",sz_m:"Medium",sz_l:"Large",
dens:"Spacing",dens_d:"Compact fits more on the screen.",d_comf:"Comfortable",d_comp:"Compact",motion:"Animations",motion_d:"Turn off for a calmer, simpler interface.",
bar:"Activity bar",bar_d:"Shows the current job and progress at the bottom.",start_p:"Open on",start_p_d:"The page shown when the app starts.",
saveto:"Save location",change:"Change",open:"Open",free:"free",notify:"Notifications",notify_d:"Tell me when a job finishes.",
dq:"Video quality",dv:"Video format",da:"Audio format",dsubs:"Add subtitles",dsubs_d:"Include subtitles in video downloads when available.",
lang:"Language",lang_d:"Applies on this device only.",upd:"Update download engine",upd_d:"Fixes downloads when a site changes.",upd_b:"Update",
clear:"Clear history",clear_d:"Removes finished jobs from the list. Your files stay in the save folder.",clear_b:"Clear",reset:"Reset appearance",reset_d:"Go back to the default look.",reset_b:"Reset",
cancel:"Cancel",use:"Use this folder",updating:"Updating…",updated:"Updated. Restart the app to use the new version.",version:"Version",
warn_ff:"ffmpeg is missing: audio, video and best-quality downloads will fail.",warn_lo:"LibreOffice is missing: Word and Office conversions are unavailable."},
he:{n_convert:"המרה",n_download:"הורדה",n_tools:"כלים",n_library:"ספרייה",n_settings:"הגדרות",
c_t:"המרת קבצים",c_s:"משנים קובץ לפורמט אחר. הקובץ המקורי לעולם לא משתנה.",c1:"בחירת קבצים",drop_t:"גררו קבצים לכאן, או",browse:"בחרו קבצים",
c2:"המרה ל",c2_h:"בחרו את הפורמט הרצוי.",c3:"אפשרויות",nocommon:"אין פורמט משותף לקבצים האלה. בחרו סוג קובץ אחד בכל פעם.",
o_img_q:"איכות תמונה",o_img_q_h:"איכות נמוכה מקטינה את הקובץ אבל מאבדת קצת פרטים. \"גבוהה\" מתאימה לרוב התמונות.",q_max:"מרבית",q_high:"גבוהה",q_med:"בינונית",q_small:"קובץ קטן",
o_img_s:"גודל תמונה",o_img_s_h:"רוחב הוא מספר הפיקסלים לרוחב התמונה. הגובה מתאים את עצמו, כך שהתמונה אף פעם לא נמתחת.",s_orig:"השאר גודל מקורי",s_w:"רוחב {n} פיקסלים",s_cus:"רוחב מותאם אישית",s_ph:"רוחב בפיקסלים, למשל 1000",
o_aud_q:"איכות שמע",o_aud_q_h:"kbps הוא כמות הנתונים שכל שנייה של שמע תופסת. ערך גבוה נשמע טוב יותר אך יוצר קובץ גדול יותר. אי אפשר לעבור את איכות המקור. FLAC ו-WAV הם ללא איבוד איכות ולכן ההגדרה לא חלה עליהם.",abr_best:"הטובה ביותר (320 kbps)",
o_vid_q:"איכות וידאו",o_vid_q_h:"איכות גבוהה שומרת על יותר פרטים ויוצרת קובץ גדול יותר.",v_high:"גבוהה (קובץ גדול)",v_bal:"מאוזנת",v_small:"קובץ קטן",
o_vid_s:"גודל וידאו",o_vid_s_h:"המספר הוא גובה התמונה בפיקסלים. 1080p הוא Full HD ו-720p הוא HD.",h_orig:"השאר גודל מקורי",go_fmt:"המר ל-{f}",nofile:"עוד לא נבחרו קבצים.",
d_t:"הורדה מקישור",d_s:"הדביקו קישור כמעט מכל אתר. ברירת המחדל היא האיכות הגבוהה ביותר.",d_ph:"הדביקו קישור כאן",video:"וידאו",audio:"אודיו בלבד",quality:"איכות וידאו",format:"פורמט",daq:"איכות שמע",
playlist:"כל הפלייליסט",subs:"כתוביות",d_go:"הורדה",rights:"הורידו רק תוכן שמותר לכם לשמור. תנאי האתר וזכויות יוצרים עדיין חלים.",best:"הטובה ביותר",
t_t:"כלים",t_s:"תיקונים מהירים לקבצים שכבר יש לכם.",tool:"כלי",tl_trim:"חיתוך וידאו או אודיו",tl_comp:"הקטנת גודל וידאו",tl_merge:"מיזוג קובצי PDF",
th_trim:"חותך קטע מקובץ וידאו או אודיו. זמנים נראים כך: 1:30.",th_comp:"מקודד מחדש את הווידאו כדי שהקובץ יתפוס פחות מקום.",th_merge:"מחבר כמה קובצי PDF לאחד, לפי סדר הבחירה.",start:"התחלה (למשל 0:30)",end:"סיום (ריק = עד הסוף)",files:"קבצים",run:"הפעלה",
l_t:"ספרייה",l_s:"כל מה שהמרתם או הורדתם בהפעלה הזו.",empty:"עדיין ריק. המירו או הורידו משהו.",save:"שמירת הקובץ",folder:"הצגה בתיקייה",remove:"הסרה",
queued:"ממתין",running:"בעבודה",done:"הושלם",error:"נכשל",ready:"מוכן",left:"נותרו",processing:"מסיים…",
s_t:"הגדרות",s_s:"שנו את המראה ואת אופן הפעולה של GrabConvert.",localonly:"את ההגדרות האלה משנים במחשב שבו GrabConvert פועל.",
g_look:"מראה",g_files:"שמירת קבצים",g_dl:"ברירות מחדל להורדה",g_lang:"שפה",g_maint:"תחזוקה",
theme:"ערכת נושא",theme_d:"כהה, בהירה, או כמו המחשב שלכם.",th_dark:"כהה",th_light:"בהירה",th_sys:"לפי המערכת",
accent:"צבע הדגשה",accent_d:"משמש לכפתורים ולהדגשות.",size:"גודל טקסט",size_d:"מגדיל או מקטין את כל הממשק.",sz_s:"קטן",sz_m:"בינוני",sz_l:"גדול",
dens:"ריווח",dens_d:"ריווח צפוף מכניס יותר תוכן למסך.",d_comf:"נוח",d_comp:"צפוף",motion:"אנימציות",motion_d:"כבו לממשק רגוע ופשוט יותר.",
bar:"סרגל פעילות",bar_d:"מציג את המשימה הנוכחית והתקדמותה בתחתית.",start_p:"פתיחה בלשונית",start_p_d:"העמוד שמוצג כשהאפליקציה נפתחת.",
saveto:"מיקום שמירה",change:"שינוי",open:"פתיחה",free:"פנויים",notify:"התראות",notify_d:"הודע לי כשמשימה מסתיימת.",
dq:"איכות וידאו",dv:"פורמט וידאו",da:"פורמט אודיו",dsubs:"הוספת כתוביות",dsubs_d:"כולל כתוביות בהורדות וידאו כשהן זמינות.",
lang:"שפה",lang_d:"חל על המכשיר הזה בלבד.",upd:"עדכון מנוע ההורדה",upd_d:"מתקן הורדות כשאתר משתנה.",upd_b:"עדכון",
clear:"ניקוי היסטוריה",clear_d:"מסיר משימות שהסתיימו מהרשימה. הקבצים נשארים בתיקיית השמירה.",clear_b:"ניקוי",reset:"איפוס מראה",reset_d:"חזרה למראה ברירת המחדל.",reset_b:"איפוס",
cancel:"ביטול",use:"שימוש בתיקייה הזו",updating:"מעדכן…",updated:"עודכן. הפעילו מחדש את האפליקציה כדי להשתמש בגרסה החדשה.",version:"גרסה",
warn_ff:"ffmpeg חסר: הורדות אודיו, וידאו ובאיכות הגבוהה ביותר ייכשלו.",warn_lo:"LibreOffice חסר: המרות Word ו-Office אינן זמינות."},
ja:{n_convert:"変換",n_download:"ダウンロード",n_tools:"ツール",n_library:"ライブラリ",n_settings:"設定",
c_t:"ファイルを変換",c_s:"ファイルを別の形式に変えます。元のファイルは変更されません。",c1:"ファイルを選ぶ",drop_t:"ここにドロップ、または",browse:"ファイルを選択",
c2:"変換先の形式",c2_h:"変換したい形式を選んでください。",c3:"オプション",nocommon:"これらのファイルに共通の形式がありません。種類ごとに選んでください。",
o_img_q:"画像の品質",o_img_q_h:"品質を下げるとファイルは小さくなりますが、細部が失われます。ほとんどの写真は「高」で十分です。",q_max:"最高",q_high:"高",q_med:"中",q_small:"小さいファイル",
o_img_s:"画像のサイズ",o_img_s_h:"幅は画像の横のピクセル数です。高さは自動で合わせるので、画像が伸びることはありません。",s_orig:"元のサイズのまま",s_w:"幅 {n} px",s_cus:"幅を指定",s_ph:"幅(ピクセル)例: 1000",
o_aud_q:"音声の品質",o_aud_q_h:"kbps は1秒あたりの音声データ量です。大きいほど高音質ですがファイルも大きくなります。元の音質を超えることはできません。FLAC と WAV は劣化のない形式なので、この設定は適用されません。",abr_best:"最高(320 kbps)",
o_vid_q:"動画の品質",o_vid_q_h:"品質を上げると細部が残り、ファイルも大きくなります。",v_high:"高(大きいファイル)",v_bal:"標準",v_small:"小さいファイル",
o_vid_s:"動画のサイズ",o_vid_s_h:"数字は映像の高さ(ピクセル)です。1080p はフルHD、720p は HD です。",h_orig:"元のサイズのまま",go_fmt:"{f} に変換",nofile:"ファイルがまだ選ばれていません。",
d_t:"リンクからダウンロード",d_s:"ほとんどのサイトのリンクを貼り付けます。既定は最高画質です。",d_ph:"ここにリンクを貼り付け",video:"動画",audio:"音声のみ",quality:"動画の画質",format:"形式",daq:"音声の品質",
playlist:"プレイリスト全体",subs:"字幕",d_go:"ダウンロード",rights:"保存する権利のあるものだけをダウンロードしてください。サイトの規約と著作権は引き続き適用されます。",best:"最高画質",
t_t:"ツール",t_s:"手持ちのファイルをすばやく加工します。",tool:"ツール",tl_trim:"動画・音声をトリミング",tl_comp:"動画のサイズを縮小",tl_merge:"PDFを結合",
th_trim:"動画や音声の一部を切り出します。時間は 1:30 のように入力します。",th_comp:"動画を再エンコードして、ファイルを小さくします。",th_merge:"複数のPDFを、選んだ順に1つにまとめます。",start:"開始(例 0:30)",end:"終了(空欄 = 最後まで)",files:"ファイル",run:"実行",
l_t:"ライブラリ",l_s:"今回のセッションで変換・ダウンロードしたものです。",empty:"まだ何もありません。変換またはダウンロードしてみましょう。",save:"ファイルを保存",folder:"フォルダで表示",remove:"削除",
queued:"待機中",running:"処理中",done:"完了",error:"失敗",ready:"準備完了",left:"残り",processing:"仕上げ中…",
s_t:"設定",s_s:"GrabConvert の見た目と動作を変更します。",localonly:"これらの設定は GrabConvert を実行しているパソコンで変更してください。",
g_look:"外観",g_files:"ファイルの保存",g_dl:"ダウンロードの既定値",g_lang:"言語",g_maint:"メンテナンス",
theme:"テーマ",theme_d:"ダーク、ライト、またはパソコンの設定に合わせます。",th_dark:"ダーク",th_light:"ライト",th_sys:"システムに合わせる",
accent:"アクセントカラー",accent_d:"ボタンや強調表示に使われます。",size:"文字サイズ",size_d:"画面全体を大きく、または小さくします。",sz_s:"小",sz_m:"中",sz_l:"大",
dens:"余白",dens_d:"コンパクトにすると画面に多く表示できます。",d_comf:"ゆったり",d_comp:"コンパクト",motion:"アニメーション",motion_d:"オフにすると落ち着いたシンプルな表示になります。",
bar:"アクティビティバー",bar_d:"現在の処理と進行状況を下部に表示します。",start_p:"起動時に開くページ",start_p_d:"アプリを起動したときに表示するページです。",
saveto:"保存先",change:"変更",open:"開く",free:"空き",notify:"通知",notify_d:"処理が終わったら知らせます。",
dq:"動画の画質",dv:"動画の形式",da:"音声の形式",dsubs:"字幕を追加",dsubs_d:"利用できる場合、動画に字幕を含めます。",
lang:"言語",lang_d:"このデバイスにのみ適用されます。",upd:"ダウンロードエンジンを更新",upd_d:"サイトの変更でダウンロードできないときに直ります。",upd_b:"更新",
clear:"履歴を消去",clear_d:"完了した項目をリストから消します。ファイルは保存先に残ります。",clear_b:"消去",reset:"外観をリセット",reset_d:"初期の見た目に戻します。",reset_b:"リセット",
cancel:"キャンセル",use:"このフォルダを使う",updating:"更新中…",updated:"更新しました。新しいバージョンを使うにはアプリを再起動してください。",version:"バージョン",
warn_ff:"ffmpeg がありません。音声・動画・最高画質のダウンロードが失敗します。",warn_lo:"LibreOffice がありません。Word/Office の変換は使えません。"}};
let L=localStorage.getItem("lang")||"en";if(!T[L])L="en";
const t=(k,v)=>{let s=(T[L]&&T[L][k])||T.en[k]||k;for(const x in v)s=s.replace("{"+x+"}",v[x]);return s};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LOCAL=["127.0.0.1","localhost"].includes(location.hostname),CT={"Content-Type":"application/json"};

/* ---------- appearance (stored on this device) ---------- */
const ACC={green:["#1fd37a","#000"],blue:["#4d8dff","#fff"],violet:["#9b7cff","#fff"],orange:["#ff8a3d","#000"],pink:["#ff5d97","#000"],red:["#e8483f","#fff"],white:["#e6e6e6","#000"]};
const PD={theme:"dark",accent:"green",size:"m",dens:"comf",motion:true,bar:true,start:"convert"};
let P={...PD,...JSON.parse(localStorage.getItem("prefs")||"{}")};
const mq=matchMedia("(prefers-color-scheme: light)");
function look(){const h=document.documentElement,light=P.theme=="light"||(P.theme=="system"&&mq.matches);
 h.dataset.t=light?"light":"dark";let [c,on]=ACC[P.accent]||ACC.green;if(P.accent=="white"&&light){c="#222";on="#fff"}
 h.style.setProperty("--acc",c);h.style.setProperty("--on",on);h.style.fontSize={s:"14px",m:"16px",l:"18px"}[P.size];
 h.dataset.d=P.dens=="comp"?"compact":"";h.dataset.m=P.motion?"":"off";h.dataset.bar=P.bar?"":"off";
 document.querySelector('meta[name=theme-color]').content=light?"#e4e4df":"#000000"}
mq.addEventListener("change",look);

/* ---------- state ---------- */
let files=[],target=null,mode="video",S={};
const C={iq:90,iw:"0",iwc:"",abr:"320",vq:23,vh:0};
const IMGK=["png","jpg","jpeg","webp","gif","bmp","tiff","ico","heic"],AUDK=["mp3","wav","flac","aac","ogg","m4a","opus"],VIDK=["mp4","mkv","webm","mov","avi","m4v"],TXTK=["md","markdown","txt","html"];
const kind=n=>{const e=n.split(".").pop().toLowerCase();return IMGK.includes(e)?"image":AUDK.includes(e)?"audio":VIDK.includes(e)?"video":TXTK.includes(e)?"text":"doc"};
const TARGETS={image:["png","jpg","webp","gif","bmp","tiff","ico","pdf"],audio:["mp3","m4a","flac","wav","ogg","opus"],video:["mp4","mkv","webm","mov","gif","mp3","m4a","wav"],doc:["pdf","docx","odt","html","txt"],text:["pdf","docx","html"]};
const QS=["best","2160","1440","1080","720","480"],VF=["mp4","mkv","webm"],AF=["mp3","m4a","flac","opus","wav"],AB=["320","256","192","128","96"];
const opts=(a,l)=>a.map(x=>`<option value="${x}">${l?l(x):x}</option>`).join("");
const qLab=x=>x=="best"?t("best"):x+"p",aLab=x=>x=="320"?t("abr_best"):x+" kbps";
const sz=b=>b>1e6?(b/1e6).toFixed(1)+" MB":Math.max(1,Math.round(b/1e3))+" KB";

/* ---------- language + navigation ---------- */
function applyLang(){document.documentElement.lang=L;document.documentElement.dir=L=="he"?"rtl":"ltr";
 $$("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));$$("[data-p]").forEach(e=>e.placeholder=t(e.dataset.p));
 fillSel();drawFiles();renderSettings();tsync();poll()}
function go(id){$$("nav button").forEach(b=>b.classList.toggle("on",b.dataset.t==id));$$("main section").forEach(s=>s.hidden=s.id!=id)}
$$("nav button").forEach(b=>b.onclick=()=>go(b.dataset.t));$("#npL").onclick=()=>go("library");

/* ---------- convert ---------- */
const drop=$("#drop");drop.onclick=e=>{if(e.target.id!="browse")$("#file").click()};$("#browse").onclick=()=>$("#file").click();
drop.onkeydown=e=>(e.key=="Enter"||e.key==" ")&&$("#file").click();
["dragover","dragenter"].forEach(v=>drop.addEventListener(v,e=>{e.preventDefault();drop.classList.add("on")}));
["dragleave","drop"].forEach(v=>drop.addEventListener(v,e=>{e.preventDefault();drop.classList.remove("on")}));
drop.addEventListener("drop",e=>addFiles(e.dataTransfer.files));$("#file").onchange=e=>{addFiles(e.target.files);e.target.value=""};
function addFiles(fl){files=files.concat([...fl]);target=null;drawFiles()}
function rmFile(i){files.splice(i,1);target=null;drawFiles()}
function drawFiles(){
 $("#flist").innerHTML=files.map((f,i)=>`<div class="frow"><span>${esc(f.name)} <small>${sz(f.size)}</small></span><button class="lnk" onclick="rmFile(${i})">${t("remove")}</button></div>`).join("");
 const ks=[...new Set(files.map(f=>kind(f.name)))],has=files.length>0;$("#st2").hidden=!has;
 const list=has?[...ks.map(k=>new Set(TARGETS[k])).reduce((a,b)=>new Set([...a].filter(x=>b.has(x))))]:[];
 $("#targets").innerHTML=list.length?list.map(x=>`<button class="chip" aria-pressed="${x==target}">${x.toUpperCase()}</button>`).join(""):`<small>${t("nocommon")}</small>`;
 $$("#targets .chip").forEach((c,i)=>c.onclick=()=>{target=list[i];drawFiles()});renderOpts(ks)}
const optBlock=(id,lk,inner)=>`<div class="opt"><label for="${id}">${t(lk)}</label>${inner}<small>${t(lk+"_h")}</small></div>`;
function renderOpts(ks){const g=$("#goConv");let h="";
 if(target){
  if(ks.includes("image")&&(IMGK.includes(target)||target=="pdf")){
   h+=optBlock("o_iq","o_img_q",`<select id="o_iq">${[[100,"q_max"],[90,"q_high"],[75,"q_med"],[55,"q_small"]].map(([v,k])=>`<option value="${v}" ${C.iq==v?"selected":""}>${t(k)}</option>`).join("")}</select>`);
   h+=optBlock("o_iw","o_img_s",`<select id="o_iw"><option value="0">${t("s_orig")}</option>${[1920,1280,800].map(n=>`<option value="${n}" ${C.iw==n?"selected":""}>${t("s_w",{n})}</option>`).join("")}<option value="c" ${C.iw=="c"?"selected":""}>${t("s_cus")}</option></select>${C.iw=="c"?`<input type="text" id="o_iwc" inputmode="numeric" placeholder="${t("s_ph")}" value="${esc(C.iwc)}" style="margin-top:.4rem">`:""}`)}
  if(["mp3","m4a","aac","ogg","opus"].includes(target))h+=optBlock("o_ab","o_aud_q",`<select id="o_ab">${AB.map(x=>`<option value="${x}" ${C.abr==x?"selected":""}>${aLab(x)}</option>`).join("")}</select>`);
  if(["mp4","mkv","webm","mov"].includes(target)&&ks.includes("video")){
   h+=optBlock("o_vq","o_vid_q",`<select id="o_vq">${[[18,"v_high"],[23,"v_bal"],[28,"v_small"]].map(([v,k])=>`<option value="${v}" ${C.vq==v?"selected":""}>${t(k)}</option>`).join("")}</select>`);
   h+=optBlock("o_vh","o_vid_s",`<select id="o_vh"><option value="0">${t("h_orig")}</option>${[1080,720,480].map(n=>`<option value="${n}" ${C.vh==n?"selected":""}>${n}p</option>`).join("")}</select>`)}}
 $("#st3").hidden=!h;$("#copts").innerHTML=h;
 g.hidden=!target;if(target)g.textContent=t("go_fmt",{f:target.toUpperCase()})+(files.length>1?` (${files.length})`:"")}
$("#copts").addEventListener("change",e=>{const i=e.target.id;
 if(i=="o_iq")C.iq=+e.target.value;if(i=="o_iw"){C.iw=e.target.value;renderOpts([...new Set(files.map(f=>kind(f.name)))])}
 if(i=="o_ab")C.abr=e.target.value;if(i=="o_vq")C.vq=+e.target.value;if(i=="o_vh")C.vh=+e.target.value;if(i=="o_iwc")C.iwc=e.target.value});
$("#copts").addEventListener("input",e=>{if(e.target.id=="o_iwc")C.iwc=e.target.value});
$("#goConv").onclick=async()=>{const w=C.iw=="c"?parseInt(C.iwc)||0:+C.iw;
 for(const f of files){const fd=new FormData();fd.append("file",f);fd.append("target",target);fd.append("quality",C.iq);fd.append("width",w);
  fd.append("abr",C.abr);fd.append("crf",C.vq);fd.append("height",C.vh);await fetch("/api/convert",{method:"POST",body:fd})}
 files=[];target=null;drawFiles();go("library");poll()};

/* ---------- download ---------- */
function fillSel(){$("#ql").innerHTML=opts(QS,qLab);$("#aq").innerHTML=opts(AB,aLab);$("#fm").innerHTML=opts(mode=="video"?VF:AF);
 $("#oq").hidden=mode=="audio";$("#oa").hidden=mode=="video";$("#aqh").hidden=mode=="video";
 if(S.out){$("#ql").value=S.quality;$("#aq").value=S.abr;$("#fm").value=mode=="video"?S.vfmt:S.afmt}}
$$("#mode .chip").forEach(c=>c.onclick=()=>{mode=c.dataset.m;$$("#mode .chip").forEach(x=>x.setAttribute("aria-pressed",x==c));fillSel()});
["#pl","#sb"].forEach(s=>$(s).onclick=e=>e.target.setAttribute("aria-pressed",e.target.getAttribute("aria-pressed")!="true"));
$("#goDl").onclick=async()=>{const url=$("#url").value.trim();if(!url){$("#url").focus();return}
 await fetch("/api/download",{method:"POST",headers:CT,body:JSON.stringify({url,mode,quality:$("#ql").value,fmt:$("#fm").value,abr:$("#aq").value,
 playlist:$("#pl").getAttribute("aria-pressed")=="true",subs:$("#sb").getAttribute("aria-pressed")=="true"})});$("#url").value="";$("#prev").innerHTML="";go("library");poll()};
let pt;$("#url").addEventListener("input",()=>{clearTimeout(pt);const u=$("#url").value.trim();$("#prev").innerHTML="";if(!/^https?:\/\//.test(u))return;
 pt=setTimeout(async()=>{try{const r=await fetch("/api/info?url="+encodeURIComponent(u));if(!r.ok)return;const i=await r.json();
 const d=i.dur?Math.floor(i.dur/60)+":"+String(i.dur%60).padStart(2,"0"):"";
 $("#prev").innerHTML=`<div class="frow" style="gap:1rem;justify-content:flex-start;margin-bottom:.6rem">${i.thumb?`<img src="${esc(i.thumb)}" alt="" style="width:7rem;border-radius:.4rem">`:""}<div><b>${esc(i.title||"")}</b><div class="hint">${esc(i.by||"")} ${d}</div></div></div>`}catch(e){}},600)});

/* ---------- tools ---------- */
const TL=$("#tl");function tsync(){$("#tTime").hidden=TL.value!="trim";$("#tlh").textContent=t("th_"+({trim:"trim",compress:"comp",merge:"merge"}[TL.value]))}TL.onchange=tsync;
$("#goTool").onclick=async()=>{const fs=[...$("#tf").files];if(!fs.length)return;const fd=new FormData();fs.forEach(f=>fd.append("files",f));
 fd.append("start",$("#ta").value);fd.append("end",$("#tb").value);await fetch("/api/tools/"+TL.value,{method:"POST",body:fd});$("#tf").value="";go("library");poll()};

/* ---------- library + activity bar ---------- */
const mmss=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
const info=j=>j.phase=="processing"?t("processing"):j.speed>0?`${j.speed.toFixed(1)} MB/s`+(j.eta?` · ${mmss(j.eta)} ${t("left")}`:""):"";
let timer;async function poll(){const js=await (await fetch("/api/jobs")).json();
 $("#jobs").innerHTML=js.length?js.map(j=>`<div class="job"><div class="t"><span>${esc(j.title)}</span><span class="st ${j.status}">${t(j.status)}</span></div>
 ${j.status=="running"||j.status=="queued"?`<div class="bar"><i style="width:${j.progress}%"></i></div>`:""}
 <div class="meta">${j.status=="done"?(LOCAL?`<button onclick="rev('${j.id}')">${t("folder")}</button>`:`<a href="/api/files/${j.id}">${t("save")}</a>`):""}
 <span>${j.status=="running"?info(j):""}</span>${j.error?`<span class="err">${esc(j.error)}</span>`:""}<button onclick="del('${j.id}')">${t("remove")}</button></div></div>`).join(""):`<div class="empty">${t("empty")}</div>`;
 const cur=js.find(j=>j.status=="running")||js.find(j=>j.status=="queued")||js[0];
 $("#npT").textContent=cur?cur.title:"GrabConvert";$("#npS").textContent=cur?t(cur.status)+(cur.status=="running"&&info(cur)?" · "+info(cur):""):t("ready");
 $("#npB").style.width=(cur?(cur.status=="done"?100:cur.progress):0)+"%";
 clearTimeout(timer);timer=setTimeout(poll,js.some(j=>j.status=="running"||j.status=="queued")?1000:4000)}
async function del(id){await fetch("/api/jobs/"+id,{method:"DELETE"});poll()}
async function rev(id){await fetch("/api/reveal/"+id,{method:"POST"})}

/* ---------- settings (built from a list, so adding one is a single line) ---------- */
const SEG=(o,m)=>({type:"seg",o,m});
const SCHEMA=[
 {g:"g_look",items:[{k:"theme",s:"p",...SEG(["dark","light","system"],{dark:"th_dark",light:"th_light",system:"th_sys"})},{k:"accent",s:"p",type:"sw"},
  {k:"size",s:"p",...SEG(["s","m","l"],{s:"sz_s",m:"sz_m",l:"sz_l"})},{k:"dens",s:"p",...SEG(["comf","comp"],{comf:"d_comf",comp:"d_comp"})},
  {k:"motion",s:"p",type:"tg"},{k:"bar",s:"p",type:"tg"},
  {k:"start",lk:"start_p",s:"p",type:"sel",o:["convert","download","tools","library"],lab:x=>t("n_"+x)}]},
 {g:"g_files",items:[{k:"out",lk:"saveto",s:"s",type:"path"},{k:"notify",s:"s",type:"tg"}]},
 {g:"g_dl",items:[{k:"quality",lk:"dq",s:"s",type:"sel",o:QS,lab:qLab},{k:"vfmt",lk:"dv",s:"s",type:"sel",o:VF},{k:"afmt",lk:"da",s:"s",type:"sel",o:AF},
  {k:"abr",lk:"daq",s:"s",type:"sel",o:AB,lab:aLab},{k:"subs",lk:"dsubs",s:"s",type:"tg"}]},
 {g:"g_lang",items:[{k:"lang",s:"l",type:"sel",o:["en","he","ja"],lab:x=>({en:"English",he:"עברית",ja:"日本語"}[x])}]},
 {g:"g_maint",items:[{k:"upd",type:"btn",act:"upd",extra:()=>`<small id="updMsg">${t("version")} ${esc(S.ytdlp||"")}</small>`},{k:"clear",type:"btn",act:"clear"},{k:"reset",type:"btn",act:"reset"}]}];
const val=it=>it.s=="p"?P[it.k]:it.s=="l"?L:S[it.k];
function ctl(it){const v=val(it),lock=it.s=="s"&&!S.local?"disabled":"";
 if(it.type=="seg")return it.o.map(o=>`<button class="chip" data-k="${it.k}" data-s="${it.s}" data-v="${o}" aria-pressed="${v==o}">${t(it.m[o])}</button>`).join("");
 if(it.type=="sw")return Object.keys(ACC).map(o=>`<button class="swatch" aria-label="${o}" style="background:${ACC[o][0]}" data-k="accent" data-s="p" data-v="${o}" aria-pressed="${v==o}"></button>`).join("");
 if(it.type=="tg")return `<input type="checkbox" class="sw" data-k="${it.k}" data-s="${it.s}" ${v?"checked":""} ${lock}>`;
 if(it.type=="sel")return `<select data-k="${it.k}" data-s="${it.s}" ${lock}>${it.o.map(o=>`<option value="${o}" ${v==o?"selected":""}>${it.lab?it.lab(o):o}</option>`).join("")}</select>`;
 if(it.type=="path")return `<button class="pill" id="sChange" ${lock}>${t("change")}</button><button class="pill" id="sOpen" ${lock}>${t("open")}</button>`;
 return `<button class="pill" data-act="${it.act}" ${it.act=="reset"?"":(it.act=="upd"&&!S.local?"disabled":"")}>${t(it.k+"_b")}</button>`}
function renderSettings(){$("#setBox").innerHTML=SCHEMA.map(g=>`<div class="sg"><h2>${t(g.g)}</h2>`+g.items.map(it=>{const lk=it.lk||it.k;
 const desc=it.type=="path"?`<small>${esc(S.out||"")}</small><small>${S.free?(S.free/1e9).toFixed(0)+" GB "+t("free"):""}</small>`:(T.en[lk+"_d"]?`<small>${t(lk+"_d")}</small>`:"")+(it.extra?it.extra():"");
 return `<div class="sr"><div class="sl"><b>${t(lk)}</b>${desc}</div><div class="ctl">${ctl(it)}</div></div>`}).join("")+`</div>`).join("");
 $("#lockNote").hidden=S.local!==false}
async function setVal(k,s,v){if(s=="p"){P[k]=v;localStorage.setItem("prefs",JSON.stringify(P));look();renderSettings()}
 else if(s=="l"){L=v;localStorage.setItem("lang",L);applyLang()}else await saveS({[k]:v})}
$("#setBox").addEventListener("click",e=>{const b=e.target.closest("[data-v],[data-act],#sChange,#sOpen");if(!b)return;
 if(b.dataset.v!==undefined)setVal(b.dataset.k,b.dataset.s,b.dataset.v);
 else if(b.id=="sChange"){browse(S.out);$("#pk").showModal()}else if(b.id=="sOpen")fetch("/api/open-out",{method:"POST"});
 else if(b.dataset.act=="clear")fetch("/api/clear",{method:"POST"}).then(poll);
 else if(b.dataset.act=="reset"){P={...PD};localStorage.setItem("prefs",JSON.stringify(P));look();renderSettings()}
 else if(b.dataset.act=="upd")upd()});
$("#setBox").addEventListener("change",e=>{const el=e.target;if(!el.dataset.k)return;
 const v=el.type=="checkbox"?el.checked:el.value;setVal(el.dataset.k,el.dataset.s,v)});
async function upd(){const m=$("#updMsg");m.textContent=t("updating");const r=await fetch("/api/update-engine",{method:"POST"});m.textContent=r.ok?t("updated"):(await r.json()).detail}
async function loadS(){S=await (await fetch("/api/settings")).json();fillSel();renderSettings()}
async function saveS(p){const r=await fetch("/api/settings",{method:"POST",headers:CT,body:JSON.stringify(p)});if(r.ok){S=await r.json();fillSel();renderSettings()}}
let cur="";async function browse(p){const d=await (await fetch("/api/dirs?path="+encodeURIComponent(p||""))).json();cur=d.path;$("#pkPath").textContent=d.path;
 $("#pkList").innerHTML=(d.parent?`<button data-p="${esc(d.parent)}">↑ ..</button>`:"")+d.dirs.map(x=>`<button data-p="${esc(x.path)}">${esc(x.name)}</button>`).join("");
 $$("#pkList button").forEach(b=>b.onclick=()=>browse(b.dataset.p))}
$("#pkNo").onclick=()=>$("#pk").close();$("#pkOk").onclick=async()=>{await saveS({out:cur});$("#pk").close()};

/* ---------- start ---------- */
fetch("/api/health").then(r=>r.json()).then(h=>{const m=[];if(!h.ffmpeg)m.push(t("warn_ff"));if(!h.soffice)m.push(t("warn_lo"));
 if(m.length){$("#warn").hidden=false;$("#warn").textContent=m.join(" ")}});
look();applyLang();loadS().then(()=>{if(S.subs)$("#sb").setAttribute("aria-pressed","true")});go(P.start);
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js");
