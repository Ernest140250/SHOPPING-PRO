document.addEventListener("DOMContentLoaded",function(){
 const c=window.SHOPPING_PRO||{};
 document.querySelectorAll("[data-whatsapp]").forEach(a=>{a.href=c.whatsappLink||"https://wa.me/2349050689837";a.target="_blank";a.rel="noopener";});
 document.querySelectorAll("[data-jumia]").forEach(a=>a.href=c.jumiaAffiliateLink||"#");
 document.querySelectorAll("[data-amazon]").forEach(a=>a.href=c.amazonAffiliateLink||"#");
 const s=document.querySelector("#productSearch");
 if(s)s.addEventListener("input",()=>document.querySelectorAll(".product-card").forEach(x=>x.hidden=!x.textContent.toLowerCase().includes(s.value.toLowerCase())));
});
