window.addEventListener("load", () => {
  console.log("loaded");
});

const btn = document.createElement("button");
btn.textContent = "Click";
document.body.appendChild(btn);

btn.addEventListener("click", () => {
  console.log("clicked");
});

const input = document.createElement("input");
document.body.appendChild(input);

input.addEventListener("input", (e) => {
  console.log(e.target.value);
});

window.addEventListener("keydown", (e) => {
  console.log(e.key);
});

const box = document.createElement("div");
box.style.width = "100px";
box.style.height = "100px";
box.style.background = "gray";
document.body.appendChild(box);

box.addEventListener("mouseover", () => {
  box.style.background = "blue";
});

box.addEventListener("mouseout", () => {
  box.style.background = "gray";
});

box.addEventListener("mousedown", () => {
  console.log("down");
});

box.addEventListener("mouseup", () => {
  console.log("up");
});

const form = document.createElement("form");
document.body.appendChild(form);

const inp = document.createElement("input");
form.appendChild(inp);

const sub = document.createElement("button");
sub.textContent = "Send";
form.appendChild(sub);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log(inp.value);
  inp.value = "";
});

const ul = document.createElement("ul");
document.body.appendChild(ul);

for (let i = 0; i < 5; i++) {
  const li = document.createElement("li");
  li.textContent = "Item " + i;
  ul.appendChild(li);

  li.addEventListener("click", () => {
    li.style.color = "red";
  });
}

setTimeout(() => {
  console.log("timeout");
}, 1000);

let n = 0;

const interval = setInterval(() => {
  n++;
  console.log(n);
  if (n === 5) {
    clearInterval(interval);
  }
}, 500);

const focusInput = document.createElement("input");
document.body.appendChild(focusInput);

focusInput.addEventListener("focus", () => {
  console.log("focus");
});

focusInput.addEventListener("blur", () => {
  console.log("blur");
});

const select = document.createElement("select");
document.body.appendChild(select);

const o1 = document.createElement("option");
o1.value = "a";
o1.textContent = "A";

const o2 = document.createElement("option");
o2.value = "b";
o2.textContent = "B";

select.appendChild(o1);
select.appendChild(o2);

select.addEventListener("change", (e) => {
  console.log(e.target.value);
});

const move = document.createElement("div");
move.style.width = "150px";
move.style.height = "150px";
move.style.background = "green";
document.body.appendChild(move);

move.addEventListener("mousemove", (e) => {
  console.log(e.offsetX, e.offsetY);
});

move.addEventListener("wheel", (e) => {
  console.log(e.deltaY);
});

const dbl = document.createElement("button");
dbl.textContent = "Double";
document.body.appendChild(dbl);

dbl.addEventListener("dblclick", () => {
  console.log("double");
});

const ctx = document.createElement("div");
ctx.style.width = "120px";
ctx.style.height = "120px";
ctx.style.background = "orange";
document.body.appendChild(ctx);

ctx.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  console.log("right click");
});

document.addEventListener("click", () => {
  console.log("document click");
});

window.addEventListener("resize", () => {
  console.log("resize");
});

window.addEventListener("scroll", () => {
  console.log("scroll");
});

const keyDiv = document.createElement("div");
keyDiv.tabIndex = 0;
keyDiv.textContent = "Press keys";
document.body.appendChild(keyDiv);

keyDiv.addEventListener("keydown", (e) => {
  console.log(e.code);
});
