const screens = {
  usernameScreen,
  menuScreen,
  globalScreen,
  privateMenu,
  privateScreen
};

function show(screen) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
}

// AFTER username save
saveUsername.onclick = () => {
  const name = usernameInput.value.trim();
  if (!name) return;
  username = name;
  localStorage.setItem("username", name);
  setOnline();
  show(menuScreen);
};

function openGlobal() {
  show(globalScreen);
}

function openPrivateMenu() {
  show(privateMenu);
}

function backToMenu() {
  show(menuScreen);
}

function backToPrivateMenu() {
  show(privateMenu);
}