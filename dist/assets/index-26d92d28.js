(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const n of e)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function u(e){const n={};return e.integrity&&(n.integrity=e.integrity),e.referrerPolicy&&(n.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?n.credentials="include":e.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(e){if(e.ep)return;e.ep=!0;const n=u(e);fetch(e.href,n)}})();document.addEventListener("DOMContentLoaded",()=>{const l=document.querySelectorAll(".slide");let a=0;function u(){l[a].classList.remove("active"),a=(a+1)%l.length,l[a].classList.add("active")}setInterval(u,5e3);const s=document.getElementById("start-date"),e=document.getElementById("end-date"),n=new Date().toISOString().split("T")[0];s.setAttribute("min",n),e.setAttribute("min",n),s.addEventListener("change",()=>{e.setAttribute("min",s.value),e.value&&e.value<s.value&&(e.value=s.value)});const c=document.getElementById("trip-form"),p=document.getElementById("itinerary-display"),h=document.getElementById("itinerary-content"),y=document.getElementById("weather-info");c.addEventListener("submit",i=>{i.preventDefault();const t=new FormData(c),r={origin:t.get("origin"),destination:t.get("destination"),startDate:t.get("start_date"),endDate:t.get("end_date"),preferences:t.getAll("preferences")},o=c.querySelector(".btn-submit"),d=o.innerText;o.innerText="Generating Your Dream Trip...",o.disabled=!0,setTimeout(()=>{v(r),o.innerText=d,o.disabled=!1,p.classList.remove("hidden"),p.scrollIntoView({behavior:"smooth"})},2e3)});function v(i){const{destination:t,startDate:r,endDate:o,preferences:d}=i,M=new Date(r),S=new Date(o),g=Math.ceil((S-M)/(1e3*60*60*24))+1;let m=`
            <div class="glass-card">
                <h3>Your AI-Powered Trip to ${t}</h3>
                <p class="subtitle">${g} Day ${d.join(" & ")} Adventure</p>
                <div class="timeline">
        `;for(let f=1;f<=g;f++)m+=`
                <div class="timeline-item">
                    <div class="day-badge">Day ${f}</div>
                    <div class="day-content">
                        <h4>${b(d)}</h4>
                        <p>${D(t)}</p>
                    </div>
                </div>
            `;m+=`
                </div>
            </div>
        `,h.innerHTML=m,y.innerHTML=`
            <div class="weather-widget">
                <span class="temp">${Math.floor(Math.random()*15)+15}°C</span>
                <span class="desc">${["Sunny","Partly Cloudy","Clear Skies"][Math.floor(Math.random()*3)]}</span>
                <p>Perfect for your outdoor activities in ${t}!</p>
            </div>
        `;const L=document.getElementById("map-placeholder");L.innerHTML=`
            <div style="width:100%; height:100%; background: #cbd5e1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px;">
                <span style="font-size: 2rem;">📍</span>
                <span style="font-weight:700; color: #475569;">${t} City Center</span>
                <span style="font-size: 0.8rem; color: #64748b;">(Dynamic AI Map Loading...)</span>
            </div>
        `}function b(i){const t={luxury:["Private Yacht Sunset Cruise","Fine Dining at Michelin Star Restaurant","Spa Retreat","Helicopter City Tour"],budget:["Local Street Food Walk","Public Park Exploration","Free Museum Entry Day","Hiking Scenic Trails"],adventure:["White Water Rafting","Bungee Jumping","Mountain Trekking","Ziplining through Forest"],family:["Theme Park Visit","Interactive Science Center","Beach Day with Sandcastle Competition","Zoo Safari"],foodie:["Traditional Cooking Class","Wine Tasting Session","Visit to Local Spice Market","Gourmet Food Tour"]};let r=[];return i.length===0?r=["Sightseeing","Local Market Visit","Museum Tour","Cafe Hopping"]:i.forEach(o=>r=r.concat(t[o])),r[Math.floor(Math.random()*r.length)]}function D(i){const t=[`Discover the hidden gems of ${i} with our curated local guide.`,`Experience the vibrant culture and history that makes ${i} unique.`,`Relax and soak in the breathtaking views of the ${i} skyline.`,`Join fellow travelers for an unforgettable experience in the heart of ${i}.`];return t[Math.floor(Math.random()*t.length)]}});
