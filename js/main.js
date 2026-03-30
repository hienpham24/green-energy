// Load your images on page-load
function preloader() {
  const imagesList = [
    "./img/img-1.jpg",
    "./img/img-2.jpg",
    "./img/img-3.jpg"
  ];
  const images = [];
  for (let i = 0; i < imagesList.length; i++) {
    images[i] = new Image();
    images[i].src = imagesList[i];
  }

  // Images ready to be used:
  console.log(`Preloaded images:\n\t${images[0].src}\n\t${images[1].src}\n\t${images[2].src}`);
};
window.addEventListener("load", preloader);


/* 
Get all buttons in a NODE LIST of buttons (array like structure) */
const buttons = document.querySelectorAll(".tab-btn");
/* 
Complete your resource-object that will store the dynamic content.
Resource object should 3 sub-objects. Give your sub-objects
meaningful names. Every sub-object should have the following
properties headingContent, bodyText, imgUrl and imgAlt. */
const resources = {
  solar: {
    headingContent: "Affordable Solar Panels",
    bodyText: "Solar panels are quickly becoming one of the smartest ways for homeowners to embrace clean, renewable energy while gaining long-term financial freedom. With technology improving and costs dropping, today’s systems let you turn your roof into a personal power plant that generates free electricity from the sun. Over time, most households save tens of thousands of dollars on energy bills, and homes with solar often sell for more, making it a strong investment in both your future and the planet’s. Modern innovations—from sleek solar shingles to high-efficiency panels and home battery storage—make solar more powerful and more attractive than ever. These systems also cut 3–4 tons of carbon emissions per year, helping reduce pollution and protect natural resources. With generous incentives like the 30% federal tax credit, going solar is more accessible than many people realize. Choosing solar isn’t just a smart financial move—it’s a meaningful step toward a cleaner, more sustainable world. <br><br><em> Source: https://www.synergyhomesfl.com/blog/green-home-energy-solutions/</em>",
    imgUrl: "img/img1.jpg",
    imgAlt: "Solar panel installation on a sunny field"
  },
  heatpumps: {
    headingContent: "Impactful Heat Pumps",
    bodyText: "Heat pumps are revolutionizing home comfort by using ultra‑efficient technology to move heat instead of generating it, which dramatically cuts energy use. Modern models use AI, smart thermostats, and eco‑friendly refrigerants to reduce your carbon footprint while keeping your home perfectly comfortable year‑round. Energy Star‑certified systems can lower heating and cooling costs by 10–30%, and the newest designs use up to 50% less energy than older equipment. Cold‑climate and variable‑speed features ensure reliable performance even in freezing temperatures. Choosing a heat pump is an easy, impactful way to save money and support a cleaner, greener future. <br><br><em> Source: https://www.synergyhomesfl.com/blog/green-home-energy-solutions/</em>",
    imgUrl: "img/img2.jpg",
    imgAlt: "Heat pumps outside house"
  },
  smarthome: {
    headingContent: "Smart Home Energy Management",
    bodyText: "Smart home systems make saving energy effortless by learning your habits and automatically adjusting how your home uses power. With tools like smart thermostats, lighting, appliances, and energy monitors working together, your home becomes a coordinated, efficient ecosystem. These devices track real‑time energy use, reduce waste, and shift major appliances to run during cheaper, cleaner off‑peak hours. Smart thermostats alone can cut heating and cooling costs by 8–15%, while smart lighting and appliance automation add even more savings. When everything is connected, your home can respond to weather changes, occupancy patterns, and utility pricing without you lifting a finger. This kind of automation not only lowers your bills but also reduces your carbon footprint in meaningful ways. By starting with just a few devices and expanding over time, any homeowner can build a smarter, greener home that pays for itself through long‑term energy savings. <br><br><em> Source: https://www.synergyhomesfl.com/blog/green-home-energy-solutions/</em>",
    imgUrl: "img/img3.jpg",
    imgAlt: "Modern home with smart energy management system"
  }
}
/* 
Get the reference to your HTML-container
that will be dynamically loaded from the resource-object. */
const contentPanel = document.querySelector(".content-panel");
/* 
The first button in a NODE LIST of buttons will initially 
have the id: active-button - this will uniquely style 
the active button (CSS rule). 

The first content from the
resource-object will be loaded on the page load:
`<h1>${headingContent}</h1>
 <img src="${imgUrl}" alt="${imgAlt}">
 <p>${bodyText}</p>` */
buttons[0].setAttribute("id", "active-button");

const firstKey = Object.keys(resources)[0];
const firstItem = resources[firstKey];

contentPanel.innerHTML = `
    <h3>${firstItem.headingContent}</h3>
    <img src="${firstItem.imgUrl}" alt="${firstItem.imgAlt}">
    <p>${firstItem.bodyText}</p>
    `;

/* 
Start your handleSelection function here. */
function handleSelection(event) {
  /* 
  Remove the id active-button from the element that
  contains it prior to the click-event. 
  
  This will require the loop throught the NODE LIST of buttons. 
  Inside the loop, use conditional and the element object method
  hasAttribute() to check if the current button in the loop containes the id.
  If it does, use element-object property removeAttribute()
  to remove the id. */
  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].hasAttribute("id")) {
      buttons[i].removeAttribute("id")
    }
  }

  /*
  Use the element-object method setAttribute() to set the id active-button 
  to the currently clicked button. */
  event.target.setAttribute("id", "active-button");
  /* 
  Use conditional and event-object to check which button is clicked
  and based on that, create HTML with the data inside the backticks:
  `<h1>${headingContent}</h1>
   <img src="${imgUrl}" alt="${imgAlt}">
   <p>${bodyText}</p>`
  Assign this content to to your HTML-container that will 
  be dynamically loaded (you already got the reference to 
  this container before you started the function handleSelection) */
  const selectedKey = event.target.getAttribute("data-key");

  if (resources[selectedKey]) {
    const {
      headingContent,
      imgUrl,
      imgAlt,
      bodyText
    } = resources[selectedKey];
    contentPanel.innerHTML = `
      <h3>${headingContent}</h3>
      <img src="${imgUrl}" alt="${imgAlt}">
      <p>${bodyText}</p>
      `;
  }
  /* 
  Close your handleSelection function here. */
}
/* 
Register all buttons to click event. The event-handler handleSelection will listen 
for this event to happen. */
for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", handleSelection);
}