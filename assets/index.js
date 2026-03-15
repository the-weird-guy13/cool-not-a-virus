document.querySelector(".funnyButton").onclick = function () {

  let i = 0;

  function openNext() {
    if (i >= 500) return;

    let w = window.open(
      "assets/popup.html",
      "MyPopup" + i,
      "width=400,height=400"
    );

    if (w) {
      let x = window.screenX + Math.random() * 1000 + Math.random() * 300;
      let y = window.screenY + Math.random() * 700;

      w.moveTo(x, y);

      w.onload = () => {
        i++;
        openNext(); // open next after this one loads
      };
    }
  }

  openNext();
};