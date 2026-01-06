const elContainer = document.getElementById("container");

loader(true);
fetch("https://json-api.uz/api/project/fn44-amaliyot/cars")
  .then((res) => {
    return res.json();
  })
  .then((res) => {
    ui(res.data);
  })
  .catch(() => {
    console.log("Error ❌");
  })
  .finally(() => {
    loader(false);
  });
function ui(data) {
  const elTemplateCard = document.getElementById("templateCard");
  data.forEach((element) => {
    const clone = elTemplateCard.cloneNode(true).content;
    clone.querySelector("h2").innerText = element.name
      ? element.name
      : "No Title";
    clone.querySelector("p").innerText = element.equipment.comfort.join(" ");
    clone.querySelector("img").src = element.image;
    clone.querySelector("button").id = element.id;
    elContainer.appendChild(clone);
  });
}
function loader(bool) {
  const elloader = document.getElementById("loader");
  const elTemplateSkeleton = document.getElementById("templateSkeleton");
  elloader.innerHTML = null;
  if (bool) {
    Array.from({ length: 7 }, (_, index) => index).forEach(() => {
      elloader.appendChild(elTemplateSkeleton.cloneNode(true).content);
    });
  }
}
loader(true);

elContainer.addEventListener("click", (evt) => {
  if (evt.target.classList.contains("js-delete")) {
    console.log(evt.target.id);
    evt.style.display = "none";
  }
});
