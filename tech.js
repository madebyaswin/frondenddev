//smooth scroller

//infnitescroll
function setupMarquee(marquee) {
  const track = marquee.querySelector(".track");
  const dir = marquee.dataset.direction === "right" ? "reverse" : "normal";
  const speed =
    parseFloat(
      marquee.dataset.speed ||
        getComputedStyle(document.documentElement).getPropertyValue("--speed")
    ) || 120; // px/sec

  // Measure original content width BEFORE cloning
  const originalChildren = Array.from(track.children).map((n) =>
    n.cloneNode(true)
  );
  const measureBox = document.createElement("div");
  measureBox.style.position = "absolute";
  measureBox.style.visibility = "hidden";
  measureBox.style.whiteSpace = "nowrap";
  measureBox.style.left = "-99999px";
  const measureTrack = document.createElement("div");
  measureTrack.style.display = "inline-flex";
  measureTrack.style.gap = getComputedStyle(track).gap;
  originalChildren.forEach((c) => measureTrack.appendChild(c.cloneNode(true)));
  measureBox.appendChild(measureTrack);
  document.body.appendChild(measureBox);
  const originalWidth = measureTrack.getBoundingClientRect().width;
  measureBox.remove();

  // Ensure we have at least 2x container width of content for a smooth loop
  const containerWidth = marquee.getBoundingClientRect().width;
  const neededWidth = Math.max(containerWidth * 2, originalWidth * 2);

  // Start track with original children, then clone until we exceed neededWidth
  track.innerHTML = "";
  originalChildren.forEach((n) => track.appendChild(n.cloneNode(true)));
  while (track.getBoundingClientRect().width < neededWidth) {
    originalChildren.forEach((n) => track.appendChild(n.cloneNode(true)));
    // Safety: avoid runaway loops if something is off
    if (track.children.length > 200) break;
  }

  // Animation distance: exactly one "original content" width
  track.style.setProperty("--scroll-distance", originalWidth + "px");

  // Duration from speed (px/sec)
  const duration = originalWidth / speed; // seconds
  track.style.setProperty("--duration", duration + "s");

  // Direction
  track.style.animationDirection = dir;
}

// Initialize all marquees on load & on resize (debounced)
const marquees = document.querySelectorAll(".marquee");
const initAll = () => marquees.forEach(setupMarquee);

window.addEventListener("load", initAll);


//followmwcursor
crsr = document.addEventListener("mousemove", (e) => {
  gsap.to("#cursor", {
    x: e.clientX - 10,
    y: e.clientY - 10,
    duration: 1,
  });
});


const img = document.querySelector(".about ");

ScrollTrigger.create({
  trigger: ".about ",
  start: "top bottom", // when top of .box hits bottom of viewport
  end: "top top", // when top of .box hits top of viewport
  scrub: 0.8,
  ease: "ease",
  stagger: 1,

  // smooth scrubbing
  animation: gsap.fromTo(
    ".about",

    { clipPath: "polygon(7% 11%, 30% 32%, 88% 2%, 0% 100%)" },
    { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }
  ),
});



gsap.registerEffect({
  name: "fadeIn",
  effect: (target, config) => {
    return gsap.from(target, {
      opacity: 0,
      x: 88,
      y: 122,

      duration: 0.3,
      ease: "power3.out",
      stagger: 0.3,
      scale: 3.05,

      yoyo: true,

      ...config,
    });
  },
  defaults: { duration: 1 },
  extendTimeline: true,
});
const tl = gsap.timeline();
tl.fadeIn(".home", { delay: 0, z:900});
tl.fadeIn(".hamburger", { delay: 0, rotate: 360 });

tl.fadeIn(".homep p", { delay: 0.2, x: "200%" ,stagger:1,ease:"power1.out",});
tl.fadeIn(".round", { delay: 0.3, ease: "bounce.out", });
tl.fadeIn(".homebut button", { delay: 0.3 });


gsap.from(".homeh", {
  y: 200,
  opacity: 0,
  duration: 1,
  ease: "bounce.out",
  stagger: 0.16,
});


const textElement = document.getElementById("text");
const words = ["start a project", "start a project", "start a project"];
let wordIndex = 0;
let charIndex = 0;

function type() {
  if (charIndex < words[wordIndex].length) {
    textElement.textContent += words[wordIndex][charIndex];
    charIndex++;
    setTimeout(type, 150);
  } else {
    setTimeout(erase, 1000);
  }
}

function erase() {
  if (charIndex > 0) {
    textElement.textContent = words[wordIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, 100);
  } else {
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(type, 500);
  }
}

type();
erase();

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  });
});

function menuAnimation() {
  var menu = document.querySelector(".hamburger");
  var full = document.querySelector(".fullscr");
  var navimg = document.querySelector("nav img");
  var flag = 0;
  menu.addEventListener("click", function () {
    if (flag == 0) {
      menu.style.opacity = 22;
      full.style.top = 0;
      navimg.style.opacity = 0;

      flag = 1;
    } else {
      menu.style.opacity = 22;
      full.style.top = "-100%";

      navimg.style.opacity = 1;
      flag = 0;
    }
  });
}
menuAnimation();

const items = document.querySelectorAll(".que");

items.forEach((item) => {
  item.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});



gsap.registerPlugin(ScrollTrigger);

// Page load animations
document.addEventListener("DOMContentLoaded", function () {
  // Header animation
  gsap.from("header", {
    duration: 1,
    y: -100,
    opacity: 0,
    ease: "power3.out",
  });
});

gsap.utils.toArray(".fade-in").forEach((element) => {
  gsap.fromTo(
    element,
    {
      opacity: 0,
      y: 50,
    },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      ease: "power2.out",
    }
  );
});

gsap.utils.toArray(".slide-in-left").forEach((element) => {
  gsap.fromTo(
    element,
    {
      opacity: 0,
      x: -100,
    },
    {
      opacity: 1,
      x: 0,
      duration: 1,
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      ease: "power2.out",
    }
  );
});

gsap.utils.toArray(".slide-in-right").forEach((element) => {
  gsap.fromTo(
    element,
    {
      opacity: 0,
      x: 100,
    },
    {
      opacity: 1,
      x: 0,
      duration: 1,
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      ease: "power2.out",
    }
  );
});

gsap.utils.toArray(".scale-in").forEach((element) => {
  gsap.fromTo(
    element,
    {
      opacity: 0,
      scale: 0.8,
    },
    {
      opacity: 1,
      scale: 1,
      duration: 1,
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      ease: "back.out(1.7)",
    }
  );
});

gsap.utils.toArray(".stagger-item").forEach((element, index) => {
  gsap.fromTo(
    element,
    {
      opacity: 0,
      y: 50,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay: index * 0.1,
      scrollTrigger: {
        trigger: element,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      ease: "power2.out",
    }
  );
});





const card=document.querySelectorAll(".twocol");
card.forEach((card)=>{
  const lighting=card.querySelectorAll(".lighting");

  card.addEventListener("mouseover",(e)=>{
    const mygod=card.getBoundingClientRect();
    const x=e.clientX - mygod.left;
    const y=e.clientY - mygod.top;

    //light move cheyyan ulla function
    gsap.to(lighting,{
       background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.15) 0%, transparent 60%)`,
       duration:0.2
    });

    const rotateX=((x/mygod.width)-0.5)*-20;
    const rotateY=((y/mygod.height)-0.5)*20;
    gsap.to(card,{rotateX,rotateY,duration:0.3,ease:"power2.out"})
    gsap.to(lighting,{opacity:1,duration:0.3});

  });
  card.addEventListener("mouseleave",()=>{
    gsap.to(card,{rotateX:0,rotateY:0,duration: 0.6, ease: "elastic.out(1,0.5)" })
    gsap.to(lighting,{opacity:0,duration:0.4})
  })
})








const cards=document.querySelectorAll(".tworow");
cards.forEach((cards)=>{
  const spotlight=cards.querySelectorAll(".spotlight");

  cards.addEventListener("mouseover",(e)=>{
    const wow=cards.getBoundingClientRect();
    const x=e.clientX - wow.left;
    const y=e.clientY - wow.top;

    //light move cheyyan ulla function
    gsap.to(spotlight,{
       background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.15) 0%, transparent 60%)`,
       duration:0.2
    });

    const rotateX=((x/wow.width)-0.5)*-20;
    const rotateY=((y/wow.height)-0.5)*20;
    gsap.to(cards,{rotateX,rotateY,duration:0.3,ease:"power2.out"})
    gsap.to(spotlight,{opacity:1,duration:0.3});

  });
  cards.addEventListener("mouseleave",()=>{
    gsap.to(cards,{rotateX:0,rotateY:0,duration: 0.6, ease: "elastic.out(1,0.5)" })
    gsap.to(spotlight,{opacity:0,duration:0.4})
  })
})
