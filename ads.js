(function () {

const style = document.createElement("style");
style.innerHTML = `
.ad-box{
width:100%;
max-width:420px;
margin:20px auto;
background:#fff;
border:1px solid #dadce0;
border-radius:10px;
overflow:hidden;
box-shadow:0 3px 10px rgba(0,0,0,.12);
font-family:Arial,sans-serif;
}

.video{
position:relative;
aspect-ratio:16/9;
background:#000;
overflow:hidden;
}

.video img{
width:100%;
height:100%;
object-fit:cover;
display:block;
}

.play-btn{
position:absolute;
left:50%;
top:50%;
transform:translate(-50%,-50%);
width:48px;
height:48px;
border-radius:50%;
background:rgba(255,255,255,.2);
display:flex;
justify-content:center;
align-items:center;
text-decoration:none;
}

.play-btn:before{
content:"";
margin-left:3px;
border-left:14px solid #fff;
border-top:8px solid transparent;
border-bottom:8px solid transparent;
}

.video-time{
position:absolute;
right:8px;
bottom:8px;
background:rgba(0,0,0,.7);
color:#fff;
padding:2px 6px;
font-size:12px;
border-radius:4px;
}

.ad-content{
padding:15px;
}

.install{
width:100%;
height:45px;
border:none;
background:#1a73e8;
color:#fff;
font-size:17px;
border-radius:6px;
cursor:pointer;
margin-top:15px;
}
`;

document.head.appendChild(style);

const html = `
<div class="ad-box">

<div class="video">

<img src="https://imagecdn.live/images/webp/3b77144a-4464-4947-83ff-c5cbe0456388.webp">

<a class="play-btn" href="https://YOUR-LINK.COM"></a>

<div class="video-time">12:03</div>

</div>

<div class="ad-content">

<h3>SAX Video</h3>

<p>Love Video Chat.</p>

<button class="install">WATCH NOW</button>

</div>

</div>
`;

document.currentScript.insertAdjacentHTML("beforebegin", html);

document.currentScript.previousElementSibling
.querySelector(".install")
.onclick = function () {
location.href="https://google.com";
};

})();
