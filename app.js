const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').toLowerCase();
let data=[],category='Tất cả',opener;
const grid=document.querySelector('#grid'),search=document.querySelector('#search'),available=document.querySelector('#available');
function el(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
const modal=el('dialog',null,'sample-dialog');modal.setAttribute('aria-labelledby','sample-title');document.body.append(modal);
const close=el('button','×','dialog-close');close.type='button';close.setAttribute('aria-label','Đóng giới thiệu mẫu');
const layout=el('div',null,'dialog-layout'),screen=el('div',null,'dialog-screen'),info=el('div',null,'dialog-info');layout.append(screen,info);modal.append(close,layout);
const clean=s=>s.replace(/^Video mẫu mời bạn xem:\s*/, '');
function stop(){screen.querySelectorAll('video').forEach(v=>v.pause());document.body.classList.remove('modal-open');opener?.focus()}
close.addEventListener('click',()=>modal.close());modal.addEventListener('close',stop);
modal.addEventListener('click',e=>{const r=modal.getBoundingClientRect();if(e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close()});
function openSample(c,s,button){
 opener=button;screen.replaceChildren();info.replaceChildren();
 if(s){const v=el('video');v.controls=true;v.playsInline=true;v.preload='metadata';v.poster=s.poster;v.src=s.src;v.setAttribute('aria-label',clean(s.title));screen.append(v)}else screen.append(el('p','Video minh họa đang được chuẩn bị.'));
 const label=el('p',c.category,'category'),title=el('h2',c.name);title.id='sample-title';
 info.append(label,title,el('h3','GIỚI THIỆU MẪU','detail-label'),el('p',c.description,'detail-description'));
 if(s)info.append(el('h3','VIDEO MINH HỌA','detail-label'),el('p',clean(s.title),'sample-subject'));
 const uses={'Bất động sản':'Giới thiệu dự án, vị trí, tiện ích và hình ảnh bất động sản.','So sánh':'Đối chiếu sản phẩm và trình bày các điểm khác biệt.','Bản tin':'Tóm tắt bài viết và trình bày thông tin theo chủ đề.'};
 info.append(el('h3','NỘI DUNG PHÙ HỢP','detail-label'),el('p',uses[c.category]||'Kể chuyện, giải thích kiến thức, giới thiệu ý tưởng và chia sẻ bài học.'));
 info.append(el('p','Có thể bắt đầu từ chủ đề, nội dung có sẵn hoặc bài viết công khai. Hình ảnh, thời lượng và âm thanh được điều chỉnh theo mẫu và yêu cầu.','detail-note'));
 const zalo=el('a',null,'zalo-community');zalo.href='https://zalo.me/g/jvjime186';zalo.target='_blank';zalo.rel='noopener noreferrer';
 const icon=el('span','Zalo','zalo-icon');icon.setAttribute('aria-hidden','true');
 zalo.append(icon,el('span','Tham gia nhóm Zalo để trao đổi kinh nghiệm'));
 const contact=el('a',null,'zalo-community zalo-contact');contact.href='https://zalo.me/0342894222';contact.target='_blank';contact.rel='noopener noreferrer';
 const contactIcon=el('span','Zalo','zalo-icon');contactIcon.setAttribute('aria-hidden','true');contact.append(contactIcon,el('span','Nhắn Mình trước khi mua nhé!'));
 const zaloActions=el('div',null,'zalo-actions');zaloActions.append(zalo,contact);info.append(zaloActions);
 modal.showModal();document.body.classList.add('modal-open');close.focus();
}
function render(){
 grid.replaceChildren();const q=norm(search.value),items=data.filter(c=>(category==='Tất cả'||c.category===category)&&(!available.checked||c.samples.length)&&norm(c.name+' '+c.description+' '+c.samples.map(s=>s.title).join(' ')).includes(q));
 let cards=0;for(const c of items)for(const s of c.samples.length?c.samples:[null]){
  cards++;const card=el('article',null,'card'),button=el('button',null,'sample-open');button.type='button';button.setAttribute('aria-label','Xem mẫu '+c.name+(s?' — '+clean(s.title):''));
  const picture=el('div',null,'sample-picture');if(s){const img=el('img');img.src=s.poster;img.alt='';img.loading='lazy';picture.append(img,el('span','▶','play-mark'))}else picture.append(el('span','Video đang chuẩn bị','pending-label'));
  const body=el('div',null,'card-content');body.append(el('p',c.category,'category'),el('h3',c.name),el('p',c.description,'description'),el('p',s?clean(s.title):'Chưa có video minh họa','card-subject'));
  button.append(picture,body);button.addEventListener('click',()=>openSample(c,s,button));card.append(button);grid.append(card);
 }
 document.querySelector('#count').textContent=items.length+' phong cách · '+cards+' ô mẫu';document.querySelector('#empty').hidden=items.length>0;
}
fetch('catalogue.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{data=d;for(const name of ['Tất cả',...new Set(d.map(c=>c.category))]){const b=el('button',name);b.type='button';b.setAttribute('aria-pressed',String(name===category));b.addEventListener('click',()=>{category=name;document.querySelectorAll('#filters button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()});document.querySelector('#filters').append(b)}render()}).catch(()=>{document.querySelector('#count').textContent='Chưa tải được danh sách. Vui lòng tải lại trang.'});
search.addEventListener('input',render);available.addEventListener('change',render);
