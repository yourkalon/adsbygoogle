(function (window) {

const css = `
.aw-box{
width:100%;
max-width:420px;
margin:20px auto;
background:#fff;
border:1px solid #dadce0;
border-radius:10px;
overflow:hidden;
box-shadow:0 3px 10px rgba(0,0,0,.12);
font-family:Arial,Helvetica,sans-serif;
}

.aw-video{
position:relative;
aspect-ratio:16/9;
background:#000;
overflow:hidden;
}

.aw-video img{
width:100%;
height:100%;
object-fit:cover;
display:block;
}

.aw-play{
position:absolute;
left:50%;
top:50%;
transform:translate(-50%,-50%);
width:48px;
height:48px;
border-radius:50%;
background:rgba(255,255,255,.18);
backdrop-filter:blur(4px);
display:flex;
align-items:center;
justify-content:center;
text-decoration:none;
transition:.2s;
}

.aw-play:before{
content:"";
margin-left:3px;
border-left:14px solid #fff;
border-top:8px solid transparent;
border-bottom:8px solid transparent;
}

.aw-play:hover{
transform:translate(-50%,-50%) scale(1.08);
}

.aw-time{
position:absolute;
right:8px;
bottom:8px;
background:rgba(0,0,0,.75);
color:#fff;
padding:2px 6px;
font-size:12px;
border-radius:4px;
}

.aw-content{
padding:14px;
}

.aw-top{
display:flex;
justify-content:space-between;
}

.aw-left{
display:flex;
}

.aw-icon{
width:52px;
height:52px;
border-radius:14px;
overflow:hidden;
margin-right:12px;
}

.aw-icon img{
width:100%;
height:100%;
object-fit:cover;
}

.aw-title{
font-size:20px;
margin-bottom:4px;
color:#202124;
}

.aw-desc{
font-size:15px;
color:#5f6368;
margin-bottom:8px;
}

.aw-meta{
display:flex;
gap:8px;
align-items:center;
font-size:14px;
color:#5f6368;
}

.aw-badge{
background:#fbbc04;
color:#fff;
padding:2px 6px;
border-radius:3px;
font-size:12px;
}

.aw-btn{
margin-top:15px;
width:100%;
height:46px;
border:0;
border-radius:6px;
background:#1a73e8;
color:#fff;
font-size:17px;
font-weight:bold;
cursor:pointer;
}

.aw-menu{
font-size:22px;
color:#777;
}
`;

if(!document.getElementById("aw-style")){
const s=document.createElement("style");
s.id="aw-style";
s.innerHTML=css;
document.head.appendChild(s);
}

window.AdWidget={

create:function(id,opt){

const el=document.getElementById(id);
if(!el)return;

el.innerHTML=`

<div class="aw-box">

<div class="aw-video">

<img src="${opt.image}">

<a class="aw-play" href="${opt.play}" target="_self"></a>

<div class="aw-time">${opt.time||"00:00"}</div>

</div>

<div class="aw-content">

<div class="aw-top">

<div class="aw-left">

<div class="aw-icon">
<img src="${opt.icon}">
</div>

<div>

<div class="aw-title">${opt.title}</div>

<div class="aw-desc">${opt.desc}</div>

<div class="aw-meta">

<span class="aw-badge">Ad</span>

<span>${opt.rating||"4.5"}</span>

<span>★★★★★</span>

<span>FREE</span>

</div>

</div>

</div>

<div class="aw-menu">⋮</div>

</div>

<button class="aw-btn">${opt.button||"WATCH NOW"}</button>

</div>

</div>

`;

el.querySelector(".aw-btn").onclick=function(){
location.href=opt.install;
};

}

};

})(window);
