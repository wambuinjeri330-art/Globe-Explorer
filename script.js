const surpriseButton = document.querySelector("#surprise-button");
const travelMessage = document.querySelector("#travel-message");

const destinations = [
  "Pack your virtual bag — today we are exploring Kyoto, Japan!",
  "Pack your virtual bag — today we are exploring Petra, Jordan!",
  "Pack your virtual bag — today we are exploring Banff, Canada!",
  "Pack your virtual bag — today we are exploring Cape Town, South Africa!",
  "Pack your virtual bag — today we are exploring Machu Picchu, Peru!"
];

surpriseButton.addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * destinations.length);
  travelMessage.textContent = destinations[randomIndex];
});
