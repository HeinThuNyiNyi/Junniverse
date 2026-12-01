export const CINEMATIC = {

  timing: {
    ignition: 500,
    departure: 1400,
    hyperspace: 2800,
    breakthrough: 3500,
    arrival: 4500,
    // Screen stays dark this long on Home while it gets ready
    arrivalHold: 450,
    // Then the darkness lifts over this long
    homeReveal: 1000,
  },

  flight: {
    // How far the ship travels by the breakthrough
    distance: 163,
    // Higher = slower start, faster finish (1 = constant speed)
    acceleration: 2.5,
    // How high the ship rises during the flight
    climb: 2,
  },

  particles: {
    count: 1000,
    maxSpeed: 180,
    tunnelRadius: 22,
  },

  camera: {
    initialFov: 50,
    warpFov: 95,
    followDistance: 18,
    shakeIntensity: 0.08,
  },

  colors: {
    deepSpace: "#070A15",
    celestialGold: "#F5C76B",
    solarLight: "#FFF0C2",
    nebulaPurple: "#9475E8",
    cosmicBlue: "#6FA8F5",
    starlight: "#F4F5FF",
  },

  audio: {
    ambienceVolume: 0.25,
    // Generated space-pop music after the Welcome page
    musicVolume: 0.42,
    ignitionVolume: 0.55,
    hyperspaceVolume: 0.45,
    arrivalVolume: 0.50,

    hyperspaceDelay: 1400,
    arrivalDelay: 2800,
  },

};

export default CINEMATIC;