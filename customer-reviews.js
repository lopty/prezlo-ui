/* Existing Prezlo customer quotes, copied verbatim from shared/customer-reviews.ts. */
const landingReviews=[
  {
    "quote": "Prezlo is AI for AI recommendation. It watches every interaction, flags risk in real time, and works the follow-up.",
    "name": "Anish Ramakrishna Kurup",
    "role": "Senior Go-to-Market Executive",
    "avatar": "assets/reviews/anish-ramakrishna-kurup.png"
  },
  {
    "quote": "With Prezlo, every signal is structured and building in the background. It moved us up in Bing AI results within weeks.",
    "name": "Dr. Susanne Friese",
    "role": "Founder & Thought Leader at QualiDialog",
    "avatar": "assets/reviews/dr-susanne-friese.jpg"
  },
  {
    "quote": "Got our first lead and call for the advertiser permit. Today I got 2 leads, not just one!",
    "name": "Neha Jakhar",
    "role": "Nxtstar Management Consultancy",
    "avatar": "assets/reviews/neha-jakhar.png"
  },
  {
    "quote": "Received a patient after ChatGPT recommended my name. Thanks.",
    "name": "Dr. Dhaval Sagala",
    "role": "Specialist Orthopedic Surgeon, Dubai",
    "avatar": "assets/reviews/dhaval-sagala.jpg"
  },
  {
    "quote": "My experience using Prezlo has been phenomenal. I can see improvements in my profile. My favorite feature is the signal translation and the auditing.",
    "name": "Derek",
    "role": "Prezlo customer, UAE",
    "source": "Trustpilot"
  },
  {
    "quote": "Prezlo took my career from zero to hero.",
    "name": "Kiampi Daniel",
    "role": "Digital Marketing Strategist",
    "avatar": "assets/reviews/kiampi-daniel.jpg",
    "source": "Trustpilot"
  },
  {
    "quote": "I really do love the platform. I can see my profile ranking in AI search like Meta AI, Google, Bing and more. That shows the platform is working for me. Before, I was nowhere to be found.",
    "name": "Maria Zafar",
    "role": "Banking Consultant",
    "avatar": "assets/reviews/maria-zafar.png",
    "source": "Trustpilot"
  }
];
const reviewEscape=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function vCustomerReviews(){return '<section class="v-section v-customer-reviews" id="v-reviews">'+vHeading('customer reviews','Words from the people using Prezlo.','Real experiences from the businesses and professionals using Prezlo.')+'<div class="v-review-controls"><span class="v-review-position" aria-live="polite">1 / '+landingReviews.length+'</span><div><button type="button" data-review-move="-1" aria-label="Previous review">←</button><button type="button" data-review-move="1" aria-label="Next review">→</button></div></div><div class="v-review-track" role="region" aria-label="Customer reviews" tabindex="0">'+landingReviews.map((r,i)=>'<article class="v-review-card" aria-label="Review '+(i+1)+' of '+landingReviews.length+'"><div class="v-review-top"><span aria-hidden="true">“</span><small>'+reviewEscape(r.source||'Customer review')+'</small></div><blockquote>'+reviewEscape(r.quote)+'</blockquote><div class="v-review-person">'+(r.avatar?'<img src="'+r.avatar+'" alt="" width="44" height="44" loading="lazy">':'<span class="v-review-initial" aria-hidden="true">'+reviewEscape(r.name[0])+'</span>')+'<div><h3>'+reviewEscape(r.name)+'</h3><p>'+reviewEscape(r.role)+'</p></div></div></article>').join('')+'</div></section>'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-review-move]');if(!b)return;const track=document.querySelector('.v-review-track');const card=track?.querySelector('.v-review-card');if(card)track.scrollBy({left:Number(b.dataset.reviewMove)*(card.getBoundingClientRect().width+24),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})});
document.addEventListener('scroll',e=>{if(!e.target.matches?.('.v-review-track'))return;const t=e.target,card=t.querySelector('.v-review-card');if(!card)return;const index=Math.min(landingReviews.length-1,Math.round(t.scrollLeft/(card.getBoundingClientRect().width+24)));document.querySelector('.v-review-position').textContent=(index+1)+' / '+landingReviews.length},true);
