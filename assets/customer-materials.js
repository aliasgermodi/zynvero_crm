(async()=>{
 const base='./assets/customer-materials/';
 const available=async(url,type)=>{try{const r=await fetch(url,{method:'HEAD'});return r.ok&&(r.headers.get('content-type')||'').includes(type)}catch{return false}};
 const labels={en:['Download brochure (PDF)','Brochure awaiting publication'],'zh-CN':['下载产品介绍（PDF）','产品资料待发布'],'zh-HK':['下載產品介紹（PDF）','產品資料待發佈']};
 await Promise.all([...document.querySelectorAll('[data-material]')].map(async el=>{
  const lang=el.dataset.material,l=labels[lang];if(!l)return;
  const url=base+lang+'/brochure.pdf';
  if(await available(url,'pdf')){const a=document.createElement('a');a.href=url;a.className='btn btn-small';a.textContent=l[0];a.target='_blank';a.rel='noopener';el.append(a);}
  else{const p=document.createElement('small');p.textContent=l[1];el.append(p);}
 }));
 const gallery=document.getElementById('customer-screenshots');if(!gallery)return;
 const cards=[
 ['en','dashboard','CRM dashboard','Overview of customer relationships and pipeline activity.','dashboard-overview'],
 ['en','conversation','Customer conversation','Simulated customer enquiry and contextual AI replies.','channel-simulation'],
 ['en','qualification','AI qualification','Structured customer requirements for human review.','ai-qualification'],
 ['en','handover','Human handover','Sales team takes control of the customer conversation.'],
 ['en','catalogue','Product catalogue','Approved product specifications, units and pricing.'],
 ['en','proforma','Proforma invoices','Commercial document preparation and approval.'],
 ['en','fulfilment','Order fulfilment','Track delivery quantities through order completion.'],
 ['en','analytics','Business analytics','Visibility into recorded customer and sales activity.'],
 ['en','knowledge','Knowledge workspace','Reviewable business information for consistent replies.'],
 ['zh-CN','conversation','简体中文客户对话','Simplified Chinese conversation example.'],
 ['zh-CN','qualification','简体中文需求分析','Qualification of a Simplified Chinese enquiry.'],
 ['zh-HK','conversation','粵語客戶對話','Cantonese conversation example.'],
 ['zh-HK','qualification','粵語需求分析','Qualification of a Cantonese enquiry.']
 ];
 const results=await Promise.all(cards.map(async ([lang,key,title,description,fallback])=>{
  let url=base+lang+'/'+key+'.webp';
  if(!(await available(url,'image/'))){if(!fallback)return null;url='./assets/showcase/'+fallback+'.webp';if(!(await available(url,'image/')))return null;}
  const article=document.createElement('article');article.className='product-card';
  const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','View '+title+' screenshot');
  const image=document.createElement('img');image.src=url;image.alt=title;image.loading='lazy';image.decoding='async';image.style.cssText='width:100%;height:auto;display:block;border-radius:8px;border:1px solid #dbe3ef';a.append(image);
  const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=description;
  article.append(a,h,p);return article;
 }));
 results.filter(Boolean).forEach(card=>gallery.append(card));
 if(!gallery.children.length){const p=document.createElement('p');p.textContent='Screenshots awaiting publication.';gallery.append(p);}
})();