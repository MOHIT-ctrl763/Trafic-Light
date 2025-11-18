let red = document.getElementById("red");
    let yellow = document.getElementById("yellow");
    let green = document.getElementById("green");

    function startTraffic() {
      red.classList.add("active");
      yellow.classList.remove("active");
      green.classList.remove("active");

      setTimeout(() => {
        red.classList.remove("active");
        yellow.classList.add("active");
      }, 3000);

      setTimeout(() => {
        yellow.classList.remove("active");
        green.classList.add("active");
      }, 4500);

      setTimeout(() => {
        green.classList.remove("active");
      }, 7000);
    }

    startTraffic();
    setInterval(startTraffic, 8000);