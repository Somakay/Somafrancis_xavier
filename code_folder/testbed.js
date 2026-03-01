let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

window.onscroll = () => {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
}

    const typed = new Typed(".multiple-text", {
      strings: ["Data Analyst", "Software Engineer", "Frontend Developer"],
      typeSpeed: 80,
      backSpeed: 80,
      backDelay: 1200,
      loop: true
    });