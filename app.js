"use strict";

function getCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("geolocation don't work"));
    }
    navigator.geolocation.getCurrentPosition(
      (position) => resolve(position),
      (error) => reject(error)
    );
  });
}

getCurrentLocation()
  .then((position) => {
    const { latitude, longitude } = position.coords;
    const root = document.querySelector("#root");
    root.textContent = `latitude: ${latitude}, longitude: ${longitude}`;
  })
  .catch((error) => console.error(error));
