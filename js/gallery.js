// 修改这里图片路径
const images = {
  bw: [
    "img/bw/01.webp",
    "img/bw/02.webp",
    "img/bw/03.webp"
  ],
  color: [
    "img/color/01.webp",
    "img/color/02.webp"
  ]
};

const type = document.currentScript.dataset.type;
const list = images[type];
let idx = 0;
const webpSource = document.getElementById("webp-src");
const imgEl = document.getElementById("current-photo");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

function render(){
  const webpPath = list[idx];
  const jpgPath = webpPath.replace(".webp", ".jpg");
  webpSource.srcset = webpPath;
  imgEl.src = jpgPath;
}
prevBtn.onclick = () => {
  idx = idx <= 0 ? list.length - 1 : idx - 1;
  render();
};
nextBtn.onclick = () => {
  idx = idx >= list.length - 1 ? 0 : idx + 1;
  render();
};
// 键盘左右
document.addEventListener("keydown", e=>{
  if(e.key === "ArrowLeft") prevBtn.click();
  if(e.key === "ArrowRight") nextBtn.click();
});
render();