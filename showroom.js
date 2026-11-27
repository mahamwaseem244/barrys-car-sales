document.addEventListener("DOMContentLoaded", function () {
  const MODAL_VEHICLES = {
    1: {
      name: "Hyundai Tucson Crossover",
      category: "CROSSOVER • 1.6L TURBO",
      price: "£24,950",
      enquireUrl: "enquiry.html?vehicle=Hyundai%20Tucson%20Crossover",
      sideImg: "images/tucson-side.png",
      topImg: "images/tucson-top.png",
      summary: "28,400 miles · Petrol · Automatic · 5 doors",
      rotateTop: false,
      description: "Practical family crossover ready for road and daily driving. Gearbox, brakes, tyres, and suspension inspected prior to listing.",
      specs: [
        ["Mileage", "28,400 mi"],
        ["Transmission", "Automatic"],
        ["Output", "148 bhp"],
        ["0–60 mph", "9.4 sec"]
      ],
      callouts: [
        { label: "1.6L Turbo Bay", x: "16%", y: "24%", side: "left" },
        { label: "Cabin & Roof", x: "86%", y: "48%", side: "right" },
        { label: "AWD / Chassis", x: "16%", y: "74%", side: "left" }
      ]
    },
    2: {
      name: "Porsche 911 Coupe",
      category: "SPORTS COUPE • 3.0L TWIN-TURBO",
      price: "£89,500",
      enquireUrl: "enquiry.html?vehicle=Porsche%20911%20Coupe",
      sideImg: "images/porsche-side.png",
      topImg: "images/porsche-top.png",
      summary: "14,200 miles · Petrol · PDK Auto · 2 doors",
      rotateTop: false,
      description: "Sculpted performance coupe with sharp handling. Performance systems, brakes, tyres, and chassis inspected prior to listing.",
      specs: [
        ["Mileage", "14,200 mi"],
        ["Transmission", "PDK Auto"],
        ["Output", "379 bhp"],
        ["0–60 mph", "4.0 sec"]
      ],
      callouts: [
        { label: "Aero Front", x: "16%", y: "24%", side: "left" },
        { label: "Sport Cabin", x: "86%", y: "48%", side: "right" },
        { label: "Rear Engine", x: "16%", y: "76%", side: "left" }
      ]
    },
    3: {
      name: "Mercedes-AMG G 63",
      category: "LUXURY SUV • 4.0L V8 BITURBO",
      price: "£134,000",
      enquireUrl: "enquiry.html?vehicle=Mercedes-AMG%20G%2063",
      sideImg: "images/g63-side.png",
      topImg: "images/g63-top.png",
      summary: "19,800 miles · Petrol · 9G-TRONIC · 5 doors",
      rotateTop: true,
      description: "Bold luxury off-roader with commanding presence. Drivetrain, suspension, brakes, and cabin electronics inspected prior to listing.",
      specs: [
        ["Mileage", "19,800 mi"],
        ["Transmission", "9G-TRONIC"],
        ["Output", "577 bhp"],
        ["0–60 mph", "4.5 sec"]
      ],
      callouts: [
        { label: "4.0L V8 Biturbo", x: "16%", y: "24%", side: "left" },
        { label: "Luxury Cabin", x: "86%", y: "48%", side: "right" },
        { label: "4x4 Drivetrain", x: "16%", y: "76%", side: "left" }
      ]
    },
    4: {
      name: "Kia Picanto Hatch",
      category: "HATCHBACK • 1.2L PETROL",
      price: "£8,995",
      enquireUrl: "enquiry.html?vehicle=Kia%20Picanto%20Hatch",
      sideImg: "images/picanto-side.png",
      topImg: "images/picanto-top.png",
      summary: "31,500 miles · Petrol · Manual · 5 doors",
      rotateTop: true,
      description: "Compact everyday hatchback built for easy city runs. Gearbox, brakes, tyres, and suspension inspected prior to listing.",
      specs: [
        ["Mileage", "31,500 mi"],
        ["Transmission", "5-Speed Manual"],
        ["Output", "83 bhp"],
        ["0–60 mph", "12.9 sec"]
      ],
      callouts: [
        { label: "1.2L Petrol", x: "16%", y: "24%", side: "left" },
        { label: "City Cabin", x: "86%", y: "48%", side: "right" },
        { label: "Hatch Boot", x: "16%", y: "76%", side: "left" }
      ]
    },
    5: {
      name: "BMW 5 Series Sport",
      category: "SPORT SALOON • 2.0L TURBO",
      price: "£27,450",
      enquireUrl: "enquiry.html?vehicle=BMW%205%20Series%20Sport",
      sideImg: "images/bmw-msport-side.png",
      topImg: "images/bmw-msport-top.png",
      summary: "22,100 miles · Petrol · Automatic · 4 doors",
      rotateTop: true,
      description: "Sleek sport saloon with modern styling and poise. Gearbox, brakes, tyres, and suspension inspected prior to listing.",
      specs: [
        ["Mileage", "22,100 mi"],
        ["Transmission", "8-Speed Auto"],
        ["Output", "248 bhp"],
        ["0–60 mph", "6.4 sec"]
      ],
      callouts: [
        { label: "2.0L Turbo", x: "16%", y: "24%", side: "left" },
        { label: "Sport Trim", x: "86%", y: "48%", side: "right" },
        { label: "Rear Axle", x: "16%", y: "76%", side: "left" }
      ]
    },
    6: {
      name: "BMW 5 Series Saloon",
      category: "EXECUTIVE SALOON • 2.0L MILD-HYBRID",
      price: "£29,900",
      enquireUrl: "enquiry.html?vehicle=BMW%205%20Series%20Saloon",
      sideImg: "images/bmw-saloon-side.png",
      topImg: "images/bmw-saloon-top.png",
      summary: "26,900 miles · Mild-Hybrid · Automatic · 4 doors",
      rotateTop: true,
      description: "Refined executive saloon for smooth long-distance comfort. Gearbox, brakes, tyres, and suspension inspected prior to listing.",
      specs: [
        ["Mileage", "26,900 mi"],
        ["Transmission", "8-Speed Auto"],
        ["Output", "188 bhp"],
        ["0–60 mph", "7.5 sec"]
      ],
      callouts: [
        { label: "Mild-Hybrid Bay", x: "16%", y: "24%", side: "left" },
        { label: "Executive Cabin", x: "86%", y: "48%", side: "right" },
        { label: "Touring Boot", x: "16%", y: "76%", side: "left" }
      ]
    }
  };

  const modal = document.getElementById("carDetailsModal");
  const specList = document.getElementById("modalSpecList");
  const calloutsContainer = document.getElementById("modalOverheadCallouts");
  const enquireBtn = document.getElementById("modalEnquireBtn");
  const closeModalBtn = modal ? modal.querySelector(".showroom-modal__close, [data-close-modal]") : null;

  const toggleVoiceBtn = document.getElementById("toggleVoiceBtn");
  const readCarDetailsBtn = document.getElementById("readCarDetailsBtn");
  const voiceCaptionBar = document.getElementById("voiceCaptionBar");

  let voiceEnabled = false;
  let lastOpenedCar = null;
  let lastTriggerElement = null;

  function speak(message) {
    if (voiceCaptionBar) {
      voiceCaptionBar.textContent = message;
    }

    if (!voiceEnabled || !("speechSynthesis" in window)) {
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }

  function buildFullCarSpeech(car) {
    const specsText = car.specs
      .map(function (pair) {
        return pair[0] + ": " + pair[1];
      })
      .join(", ");

    const calloutText = (car.callouts || [])
      .map(function (item) {
        return item.label;
      })
      .join(", ");

    return (
      car.name +
      ", " +
      car.category +
      ", priced at " +
      car.price +
      (car.summary ? ". " + car.summary : "") +
      ". " +
      car.description +
      " Specifications: " +
      specsText +
      (calloutText ? ". Overhead view highlights: " + calloutText + "." : ".")
    );
  }

  function renderCallouts(callouts) {
    if (!calloutsContainer) return;
    calloutsContainer.innerHTML = (callouts || [])
      .map(function (item) {
        const sideClass = item.side === "right" ? " overhead-callout--right" : " overhead-callout--left";
        return '<span class="overhead-callout' + sideClass + '" style="left:' + item.x + ";top:" + item.y + ';">' + item.label + "</span>";
      })
      .join("");
  }

  function openModal(id, triggerEl) {
    const car = MODAL_VEHICLES[id];
    if (!car || !modal) return;

    lastTriggerElement = triggerEl || document.activeElement;
    lastOpenedCar = car;

    document.getElementById("modalCarTitle").textContent = car.name;
    document.getElementById("modalCarCategory").textContent = car.category;
    document.getElementById("modalCarPrice").textContent = car.price;
    const summaryEl = document.getElementById("modalCarSummary");
    if (summaryEl) {
      const parts = (car.summary || "")
        .split("·")
        .map(function (item) {
          return item.trim();
        })
        .filter(Boolean);

      summaryEl.innerHTML = parts
        .map(function (part) {
          return '<span class="showroom-modal__pill">' + part + "</span>";
        })
        .join("");
    }

    document.getElementById("modalCarDesc").textContent = car.description;

    const sideImg = document.getElementById("modalSideImg");
    sideImg.src = car.sideImg;
    sideImg.alt = car.name + " side profile";

    const topImg = document.getElementById("modalTopImg");
    topImg.src = car.topImg;
    topImg.alt = car.name + " overhead profile";
    topImg.setAttribute("data-vehicle-id", id);
    topImg.classList.toggle("rotate-90", car.rotateTop);

    renderCallouts(car.callouts);

    if (specList) {
      specList.innerHTML = car.specs
        .map(function (pair) {
          return '<li><span class="spec-grid__label">' + pair[0] + '</span><span class="spec-grid__value">' + pair[1] + "</span></li>";
        })
        .join("");
    }

    if (enquireBtn) {
      enquireBtn.href = car.enquireUrl;
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (closeModalBtn) {
      closeModalBtn.focus();
    }

    speak(buildFullCarSpeech(car));
  }

 function closeModal() {
    if (!modal) return;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (voiceCaptionBar) {
      voiceCaptionBar.textContent = "";
    }
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastTriggerElement && typeof lastTriggerElement.focus === "function") {
      lastTriggerElement.focus();
      lastTriggerElement = null;
    }
  }

  if (toggleVoiceBtn) {
    toggleVoiceBtn.addEventListener("click", function () {
      voiceEnabled = !voiceEnabled;
      toggleVoiceBtn.setAttribute("aria-pressed", String(voiceEnabled));
      toggleVoiceBtn.textContent = voiceEnabled
        ? "Voice Read-Aloud: On"
        : "Voice Read-Aloud: Off";
      document.body.classList.toggle("voice-enabled", voiceEnabled);

      if (!voiceEnabled && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      speak(
        voiceEnabled
          ? "Voice read-aloud is now on. Selecting a vehicle or clicking Read Selected Car will speak the details."
          : "Voice read-aloud is now off."
      );
    });
  }

  if (readCarDetailsBtn) {
    readCarDetailsBtn.addEventListener("click", function () {
      if (!lastOpenedCar) {
        speak("No car modal is currently open. Select View Details on any vehicle first.");
        return;
      }
      speak(buildFullCarSpeech(lastOpenedCar));
    });
  }

  document.querySelectorAll("[data-car-id]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal(btn.getAttribute("data-car-id"), btn);
    });
  });

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target.hasAttribute("data-close-modal")) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
});