const guestForm = document.querySelector("#guestForm");
const nameInput = document.querySelector("#name");
const messageInput = document.querySelector("#message");
const guestList = document.querySelector("#guestList");
const guestCount = document.querySelector("#guestCount");

let guests = JSON.parse(localStorage.getItem("guests")) || [
  {
    name: "이서연",
    message:
      "도현님 포트폴리오 너무 멋져요! ShopEase 프로젝트 실제로 사용해봤는데 UX가 정말 좋더라구요 🔥",
    like: 7,
    time: "2시간 전",
    color: "purple",
  },
  {
    name: "박준혁",
    message:
      "DevUtils 쓰고 있어요! 정말 생산성이 많이 올라갔습니다. 다음 프로젝트도 기대할게요 👏",
    like: 3,
    time: "어제",
    color: "green",
  },
  {
    name: "김민아",
    message:
      "코드 너무 깔끔하게 짜시네요. GitHub 보고 배우고 있습니다 ✨ 취업 성공하세요!",
    like: 5,
    time: "3일 전",
    color: "orange",
  },
];

function saveGuests() {
  localStorage.setItem("guests", JSON.stringify(guests));
}

function getAvatarText(name) {
  return name.slice(0, 1);
}

function getRandomColor() {
  const colors = ["purple", "green", "orange", "blue", "pink"];
  const index = Math.floor(Math.random() * colors.length);
  return colors[index];
}

function getColorCode(color) {
  const colors = {
    purple: "linear-gradient(135deg, #a78bfa, #f472b6)",
    green: "linear-gradient(135deg, #34d399, #14b8a6)",
    orange: "linear-gradient(135deg, #fb7185, #f59e0b)",
    blue: "linear-gradient(135deg, #38bdf8, #818cf8)",
    pink: "linear-gradient(135deg, #f472b6, #fb7185)",
  };

  return colors[color];
}

function renderGuests() {
  guestList.innerHTML = "";
  guestCount.textContent = `총 ${guests.length}개`;

  guests.forEach((guest, index) => {
    const card = document.createElement("article");
    card.className = "guest-card";

    card.innerHTML = `
      <div 
        class="guest-avatar"
        style="background: ${getColorCode(guest.color)}"
      >
        ${getAvatarText(guest.name)}
      </div>

      <div class="guest-content">
        <div class="guest-top">
          <strong>${guest.name}</strong>
          <button onclick="increaseLike(${index})">♡ ${guest.like}</button>
        </div>

        <p class="time">◷ ${guest.time}</p>
        <p class="guest-message">${guest.message}</p>
      </div>
    `;

    guestList.appendChild(card);
  });
}

function increaseLike(index) {
  guests[index].like += 1;
  saveGuests();
  renderGuests();
}

guestForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const message = messageInput.value.trim();

  if (name === "") {
    alert("이름을 입력해주세요.");
    return;
  }

  if (message === "") {
    alert("메시지를 입력해주세요.");
    return;
  }

  const newGuest = {
    name: name,
    message: message,
    like: 0,
    time: "방금 전",
    color: getRandomColor(),
  };

  guests.unshift(newGuest);
  saveGuests();
  renderGuests();

  nameInput.value = "";
  messageInput.value = "";
});

renderGuests();