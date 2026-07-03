// ── 메뉴 목록 ────────────────────────────────
const MENUS = [
  "김치찌개", "제육볶음", "돈가스", "비빔밥", "라면",
  "초밥", "치킨", "피자", "햄버거", "파스타",
  "마라탕", "쌀국수", "떡볶이", "냉면", "삼겹살",
  "짜장면", "짬뽕", "카레", "국밥", "샐러드",
];

// 파티 팔레트 (세그먼트 색)
const PALETTE = [
  "#ff3d9a", "#7b2ff7", "#18d0e0", "#ffd23d", "#c6ff3d",
  "#ff7a3d", "#3d7bff", "#ff3d6e", "#3dffb0", "#b03dff",
];

// 메뉴별 이미지 정보.
//  - emoji: 사진이 로드되기 전/실패했을 때 화면을 채우는 대체 이모지
//  - img  : 해당 메뉴의 음식 사진 URL. 위키미디어 공용(Wikimedia Commons)의
//           각 요리 대표 사진으로, 메뉴와 100% 매칭되며 사람 없이 음식만 담긴 사진들.
//           직접 찍은 사진을 쓰려면 images/ 폴더에 넣고 "images/마라탕.jpg"처럼 바꾸면 됨.
const MENU_INFO = {
  "김치찌개": { emoji: "🍲", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Korean_stew_dish_-_Kimchi-jjigae_Kimchi_Stew_2019_%2801%29.jpg/1280px-Korean_stew_dish_-_Kimchi-jjigae_Kimchi_Stew_2019_%2801%29.jpg" },
  "제육볶음": { emoji: "🍖", img: "https://upload.wikimedia.org/wikipedia/commons/6/65/%EC%A0%9C%EC%9C%A1_%EB%B3%B6%EC%9D%8C.jpg" },
  "돈가스":   { emoji: "🍱", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tonkatsu_of_Kimukatsu.jpg/1280px-Tonkatsu_of_Kimukatsu.jpg" },
  "비빔밥":   { emoji: "🍚", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Dolsot-bibimbap.jpg/1280px-Dolsot-bibimbap.jpg" },
  "라면":     { emoji: "🍜", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/2016_Indomie_Mi_Goreng_Rendang_NL_01.jpg/1280px-2016_Indomie_Mi_Goreng_Rendang_NL_01.jpg" },
  "초밥":     { emoji: "🍣", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Sushi_platter.jpg/1280px-Sushi_platter.jpg" },
  "치킨":     { emoji: "🍗", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Fried-Chicken-Set.jpg/1280px-Fried-Chicken-Set.jpg" },
  "피자":     { emoji: "🍕", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Pizza-3007395.jpg/1280px-Pizza-3007395.jpg" },
  "햄버거":   { emoji: "🍔", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/RedDot_Burger.jpg/1280px-RedDot_Burger.jpg" },
  "파스타":   { emoji: "🍝", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/%28Pasta%29_by_David_Adam_Kess_%28pic.2%29.jpg/1280px-%28Pasta%29_by_David_Adam_Kess_%28pic.2%29.jpg" },
  "마라탕":   { emoji: "🌶️", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Malatang_from_South_Korea.jpg/1280px-Malatang_from_South_Korea.jpg" },
  "쌀국수":   { emoji: "🍜", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Bowl_of_Meatball_pho.jpg/1280px-Bowl_of_Meatball_pho.jpg" },
  "떡볶이":   { emoji: "🌶️", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Tteokbokki.JPG/1280px-Tteokbokki.JPG" },
  "냉면":     { emoji: "🍜", img: "https://upload.wikimedia.org/wikipedia/commons/5/58/Naengmyeon_%28cold_noodles%29.jpg" },
  "삼겹살":   { emoji: "🥓", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Samgyeopsal-gui.jpg/1280px-Samgyeopsal-gui.jpg" },
  "짜장면":   { emoji: "🍜", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Jajangmyeon.jpg/1280px-Jajangmyeon.jpg" },
  "짬뽕":     { emoji: "🍲", img: "https://upload.wikimedia.org/wikipedia/commons/4/44/Jjampong.JPG" },
  "카레":     { emoji: "🍛", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Beef_curry_rice_003.jpg/1280px-Beef_curry_rice_003.jpg" },
  "국밥":     { emoji: "🍲", img: "https://upload.wikimedia.org/wikipedia/commons/8/8b/Dwaeji-gukbap.jpg" },
  "샐러드":   { emoji: "🥗", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Salad_platter.jpg/1280px-Salad_platter.jpg" },
};

// ── 룰렛 그리기 ──────────────────────────────
const canvas = document.getElementById("wheel");
const ctx = canvas.getContext("2d");
const size = canvas.width;
const center = size / 2;
const radius = center - 6;
const sliceAngle = (2 * Math.PI) / MENUS.length;

function drawWheel() {
  ctx.clearRect(0, 0, size, size);

  MENUS.forEach((menu, i) => {
    const start = i * sliceAngle - Math.PI / 2;
    const end = start + sliceAngle;

    // 조각
    ctx.beginPath();
    ctx.moveTo(center, center);
    ctx.arc(center, center, radius, start, end);
    ctx.closePath();
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.stroke();

    // 글자
    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(start + sliceAngle / 2);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#1a1030";
    ctx.font = "600 22px 'Jua', sans-serif";
    ctx.fillText(menu, radius - 18, 0);
    ctx.restore();
  });
}
drawWheel();

// ── 회전 로직 ────────────────────────────────
const spinBtn = document.getElementById("spin");
const resultEl = document.getElementById("result");
const foodPop = document.getElementById("foodPop");
const foodImg = document.getElementById("foodImg");
const foodEmoji = document.getElementById("foodEmoji");
const SPIN_MS = 4600; // 회전 애니메이션 길이(ms)
let currentRotation = 0;
let spinning = false;

function spin() {
  if (spinning) return;
  spinning = true;
  spinBtn.disabled = true;
  resultEl.classList.remove("show");
  foodPop.classList.remove("show"); // 이전 음식 팝업 숨김

  const winnerIndex = Math.floor(Math.random() * MENUS.length);

  // 포인터(맨 위)가 당첨 칸을 가리키도록 목표 각도 계산.
  // 당첨 칸을 맨 위로 보내려면 회전값의 360 나머지가 (360 - targetCenter)여야 한다.
  const sliceDeg = 360 / MENUS.length;
  const targetCenter = winnerIndex * sliceDeg + sliceDeg / 2;
  const targetMod = (360 - targetCenter) % 360;

  // 현재 각도에서 목표 나머지까지 앞으로 더 돌아야 할 각도(0~360)만 더한다.
  // 이렇게 하지 않고 매번 오프셋을 누적하면 두 번째 스핀부터 어긋난다.
  const currentMod = ((currentRotation % 360) + 360) % 360;
  const delta = ((targetMod - currentMod) % 360 + 360) % 360;
  const extraTurns = 5 + Math.floor(Math.random() * 3); // 5~7바퀴
  const targetRotation = currentRotation + extraTurns * 360 + delta;

  canvas.style.transition = `transform ${SPIN_MS}ms cubic-bezier(0.12, 0.7, 0.12, 1)`;
  canvas.style.transform = `rotate(${targetRotation}deg)`;
  currentRotation = targetRotation;

  // transitionend는 탭 전환·렌더 최적화 등으로 누락될 수 있어
  // 애니메이션 길이만큼의 타이머로 매번 확실하게 완료 처리한다.
  setTimeout(() => {
    showResult(MENUS[winnerIndex]);
    showFoodPopup(MENUS[winnerIndex]);
    burstConfetti();
    spinning = false;
    spinBtn.disabled = false;
  }, SPIN_MS);
}

// 결정된 메뉴의 음식 이미지를 화면 가득 팝업으로 띄운다.
function showFoodPopup(menu) {
  const info = MENU_INFO[menu] || { emoji: "🍽️" };

  // 먼저 대체 이모지를 세팅(사진 로드 전/실패 시 이게 보임)
  foodEmoji.textContent = info.emoji;
  foodImg.style.display = "none";

  // 메뉴에 매칭되는 음식 사진을 로드(성공 시에만 표시 → 엉뚱한 이미지 방지)
  if (info.img) {
    foodImg.onload = () => { foodImg.style.display = "block"; };
    foodImg.onerror = () => { foodImg.style.display = "none"; };
    foodImg.src = info.img;
  } else {
    foodImg.removeAttribute("src");
  }

  // 팝업 애니메이션 재시작(같은 클래스 재적용을 위해 리플로우 강제)
  foodPop.classList.remove("show");
  void foodPop.offsetWidth;
  foodPop.classList.add("show");
}

function showResult(menu) {
  resultEl.innerHTML = `오늘은 <strong>${menu}</strong> 어때요? 😋`;
  resultEl.classList.add("show");
}

spinBtn.addEventListener("click", spin);

// ── 콘페티 ───────────────────────────────────
const confettiCanvas = document.getElementById("confetti");
const cctx = confettiCanvas.getContext("2d");
let pieces = [];

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
resizeConfetti();
window.addEventListener("resize", resizeConfetti);

function burstConfetti() {
  const colors = PALETTE;
  for (let i = 0; i < 140; i++) {
    pieces.push({
      x: window.innerWidth / 2,
      y: window.innerHeight * 0.35,
      vx: (Math.random() - 0.5) * 14,
      vy: Math.random() * -14 - 4,
      size: Math.random() * 8 + 4,
      color: colors[(Math.random() * colors.length) | 0],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      life: 1,
    });
  }
}

function tickConfetti() {
  cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  pieces.forEach((p) => {
    p.vy += 0.35; // 중력
    p.x += p.vx;
    p.y += p.vy;
    p.vx *= 0.99;
    p.rot += p.vr;
    p.life -= 0.008;

    cctx.save();
    cctx.globalAlpha = Math.max(p.life, 0);
    cctx.translate(p.x, p.y);
    cctx.rotate(p.rot);
    cctx.fillStyle = p.color;
    cctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    cctx.restore();
  });
  pieces = pieces.filter((p) => p.life > 0 && p.y < confettiCanvas.height + 40);
  requestAnimationFrame(tickConfetti);
}
tickConfetti();
