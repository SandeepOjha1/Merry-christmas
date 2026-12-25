(() => {
      const messages = [
        "I love you soo much baby ❤️",
        "You are the best girlfriend 🌹",
        "Thanks for coming into my life and for changing it ✨",
        "I'll love you till my last breath 💫",
        "Will you be my girlfriend? ❤️🌹"
      ];
      const keepsakes = [
        { art: "💗", note: "A little reminder that my favorite place is right beside you." },
        { art: "🌹", note: "A little garden of love, blooming just for you." },
        { art: "✦", note: "Prerna, I still smile thinking about our first date at Sawagat Mall on 4 October 2026: snacks before the movie, wandering the shops afterward, then realizing we'd forgotten a photo and going back for the photo booth. We ended the day with momos and pav bhaji, then headed back to our hostels 10–15 minutes later. I hope we make countless memories like that. ✨" },
        { art: "∞", note: "My heart will keep choosing you, through every season." },
        { art: "💍", note: "Here's to a whole new chapter, with you by my side." }
      ];
      const proposalNote = "I don't know how to explain it, but you make me smile like no one else does. ❤️ I just wanna make more beautiful memories with you, share every little thing, and be there for you always. Sooo, will you be mine? 🥹💕";
      const photoSets = [
        ["1.jpeg", "2.jpeg", "4.jpeg", "5.jpeg", "21.jpeg", "29.jpeg", "37.jpeg"],
        ["34.jpeg", "35.jpeg", "11.jpeg"],
        ["8.jpeg", "22.jpeg", "23.jpeg", "24.jpeg", "25.jpeg"],
        ["30.jpeg", "31.jpeg", "32.jpeg", "20.jpeg", "17.jpeg", "38.jpeg"],
        ["49.jpeg", "7.jpeg", "46.jpeg","47.jpeg", "45.jpeg", "14.jpeg", "16.jpeg", "39.jpeg", "43.jpeg", "42.jpeg", "44.jpeg", "12.jpeg", "41.jpeg", "40.jpeg", "13.jpeg"]
      ];
      const giftButtons = [...document.querySelectorAll(".gift")];
      const overlay = document.getElementById("messageOverlay");
      const card = overlay.querySelector(".message-card");
      const message = document.getElementById("messageText");
      const label = document.getElementById("messageLabel");
      const surpriseArt = document.getElementById("surpriseArt");
      const surpriseNote = document.getElementById("surpriseNote");
      const photoHint = document.getElementById("photoHint");
      const photoGallery = document.getElementById("photoGallery");
      const galleryHeading = document.getElementById("galleryHeading");
      const photoClose = document.getElementById("photoClose");
      const photoCard = document.getElementById("photoCard");
      const galleryImage = document.getElementById("galleryImage");
      const galleryCaption = document.getElementById("galleryCaption");
      const photoCount = document.getElementById("photoCount");
      const closeButton = overlay.querySelector(".close-button");
      const treeTrigger = document.getElementById("treeTrigger");
      const treeGateNotice = document.getElementById("treeGateNotice");
      const greetingOverlay = document.getElementById("greetingOverlay");
      const closeGreeting = document.getElementById("closeGreeting");
      const actions = document.getElementById("proposalActions");
      const yesButton = document.getElementById("yesButton");
      const noButton = document.getElementById("noButton");
      const replayButton = document.getElementById("replayButton");
      const carouselToggle = document.getElementById("carouselToggle");
      const backgroundMusic = document.getElementById("backgroundMusic");
      const musicToggle = document.getElementById("musicToggle");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let activeGift = -1;
      let closeTimer;
      let noMoves = 0;
      let galleryPhotos = [];
      let currentPhoto = 0;
      let isTransitioning = false;
      let slideshowTimer;
      let carouselPaused = false;
      let swipeStart;
      let proposalAccepted = false;
      let treeUnlocked = false;


      function setMusicButton(playing, label) {
        musicToggle.setAttribute("aria-pressed", String(playing));
        musicToggle.setAttribute("aria-label", label);
        musicToggle.title = label;
      }


      function startMusic() {
        const playback = backgroundMusic.play();
        if (playback && typeof playback.then === "function") {
          playback.then(() => setMusicButton(true, "Pause Christmas music"))
            .catch(() => setMusicButton(false, "Tap to play Christmas music"));
        } else {
          setMusicButton(true, "Pause Christmas music");
        }
      }

      backgroundMusic.volume = .35;
      backgroundMusic.addEventListener("play", () => setMusicButton(true, "Pause Christmas music"));
      backgroundMusic.addEventListener("pause", () => setMusicButton(false, "Play Christmas music"));
      backgroundMusic.addEventListener("error", () => setMusicButton(false, "Christmas music could not be loaded"));
      musicToggle.addEventListener("click", () => {
        if (backgroundMusic.paused) {
          startMusic();
        } else {
          backgroundMusic.pause();
        }
      });

      function startMusicOnFirstInteraction(event) {
        document.removeEventListener("pointerdown", startMusicOnFirstInteraction);
        document.removeEventListener("keydown", startMusicOnFirstInteraction);
        const target = event.target;
        if (target && typeof target.closest === "function" && target.closest("#musicToggle")) return;
        if (backgroundMusic.paused) startMusic();
      }

      document.addEventListener("pointerdown", startMusicOnFirstInteraction);
      document.addEventListener("keydown", startMusicOnFirstInteraction);
      startMusic();

      function burst(x, y, count, hearts) {
        if (reducedMotion) return;
        const colors = [42, 350, 155, 195, 48, 330];
        for (let i = 0; i < count; i++) {
          const particle = document.createElement("span");
          const angle = Math.random() * Math.PI * 2;
          const distance = 55 + Math.random() * (hearts ? 260 : 170);
          particle.className = "sparkle";
          particle.textContent = hearts && i % 4 === 0 ? "♥" : "";
          particle.style.left = `${x}px`;
          particle.style.top = `${y}px`;
          particle.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
          particle.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
          particle.style.setProperty("--hue", colors[i % colors.length]);
          if (particle.textContent) {
            particle.style.width = "auto";
            particle.style.height = "auto";
            particle.style.background = "transparent";
            particle.style.boxShadow = "none";
            particle.style.color = "#ff91a9";
            particle.style.fontSize = `${14 + Math.random() * 15}px`;
          }
          document.body.appendChild(particle);
          particle.addEventListener("animationend", () => particle.remove(), { once: true });
        }
      }

      function updatePhoto() {
        const filename = galleryPhotos[currentPhoto];
        const name = filename.replace(/\.jpeg$/i, "");
        galleryImage.src = `Images/${filename}`;
        galleryImage.alt = `Photo ${name}`;
        galleryCaption.textContent = name;
        photoCount.textContent = `${currentPhoto + 1} / ${galleryPhotos.length} · ${carouselPaused ? "paused" : "looping"}`;
        galleryImage.classList.remove("photo-image-reveal");
        void galleryImage.offsetWidth;
        galleryImage.classList.add("photo-image-reveal");
      }

      function updateCarouselControl() {
        carouselToggle.textContent = carouselPaused ? "▶" : "Ⅱ";
        carouselToggle.setAttribute("aria-pressed", String(carouselPaused));
        carouselToggle.setAttribute("aria-label", carouselPaused ? "Resume photo carousel" : "Pause photo carousel");
        photoGallery.classList.toggle("is-paused", carouselPaused);
      }

      function startCarousel() {
        clearInterval(slideshowTimer);
        if (carouselPaused || galleryPhotos.length < 2) return;
        slideshowTimer = setInterval(() => navigatePhoto(1), 3800);
      }

      function navigatePhoto(direction) {
        if (galleryPhotos.length < 2 || isTransitioning) return;
        isTransitioning = true;

        if (reducedMotion) {
          currentPhoto = (currentPhoto + direction + galleryPhotos.length) % galleryPhotos.length;
          updatePhoto();
          isTransitioning = false;
          return;
        }

        const rotation = direction > 0 ? -88 : 88;
        const outgoing = photoCard.animate(
          [
            { transform: "perspective(1400px) rotateY(0deg) translateZ(0) scale(1)", opacity: 1 },
            { transform: `perspective(1400px) rotateY(${rotation}deg) translateZ(-95px) scale(.78)`, opacity: .15 }
          ],
          { duration: 390, easing: "cubic-bezier(.65, 0, .35, 1)" }
        );

        outgoing.onfinish = () => {
          if (photoGallery.hidden) {
            isTransitioning = false;
            return;
          }

          currentPhoto = (currentPhoto + direction + galleryPhotos.length) % galleryPhotos.length;
          updatePhoto();

          const incoming = photoCard.animate(
            [
              { transform: `perspective(1400px) rotateY(${-rotation}deg) translateZ(-95px) scale(.78)`, opacity: .15 },
              { transform: "perspective(1400px) rotateY(0deg) translateZ(0) scale(1)", opacity: 1 }
            ],
            { duration: 490, easing: "cubic-bezier(.2, .8, .2, 1)" }
          );
          incoming.onfinish = () => { isTransitioning = false; };
        };
      }

      function showPhotos(giftIndexes, showEverything) {
        clearInterval(slideshowTimer);
        photoCard.getAnimations().forEach((animation) => animation.cancel());
        isTransitioning = false;
        galleryPhotos = giftIndexes.flatMap((giftIndex) => photoSets[giftIndex]);
        currentPhoto = 0;
        carouselPaused = false;
        updateCarouselControl();
        updatePhoto();
        galleryHeading.textContent = showEverything
          ? "Every little memory, on repeat ✨"
          : activeGift === 4
            ? "Our story, on repeat ✨"
            : activeGift === 2
              ? "Our first date · Sawagat Mall · 4 October 2026 ✨"
            : `A little photo keepsake · Gift ${activeGift + 1}`;
        photoGallery.hidden = false;
        photoGallery.setAttribute("aria-hidden", "false");
        card.setAttribute("aria-hidden", "true");
        photoHint.textContent = "Your photos are above your gift — tap “Back to gift” to return.";
        surpriseArt.setAttribute("aria-expanded", "true");
        surpriseArt.setAttribute("aria-label", "Hide the photos");
        photoClose.focus({ preventScroll: true });
        startCarousel();
      }

      function hidePhotos(restoreFocus = false) {
        clearInterval(slideshowTimer);
        photoCard.getAnimations().forEach((animation) => animation.cancel());
        isTransitioning = false;
        photoGallery.hidden = true;
        photoGallery.setAttribute("aria-hidden", "true");
        card.removeAttribute("aria-hidden");
        galleryPhotos = [];
        currentPhoto = 0;
        carouselPaused = false;
        updateCarouselControl();
        galleryImage.removeAttribute("src");
        galleryImage.alt = "";
        galleryImage.classList.remove("photo-image-reveal");
        galleryCaption.textContent = "";
        photoCount.textContent = "";
        photoHint.textContent = activeGift === 4 && proposalAccepted
          ? "You said YES! Tap the heart to reveal every photo 💕"
          : "Before you close this gift, tap the emoji to see your photos 💕";
        surpriseArt.setAttribute("aria-expanded", "false");
        surpriseArt.setAttribute(
          "aria-label",
          activeGift === 4 && !proposalAccepted
            ? "Say yes first to unlock the photos"
            : activeGift === 4
              ? "Tap to reveal all the photos"
              : "Tap to reveal this gift's photos"
        );
        surpriseArt.classList.toggle("is-ready", activeGift === 4 && proposalAccepted);
        if (restoreFocus && activeGift >= 0) surpriseArt.focus({ preventScroll: true });
      }

      function closeGift() {
        if (activeGift < 0) return;
        const closingIndex = activeGift;
        hidePhotos();
        activeGift = -1;
        overlay.classList.remove("is-visible");
        overlay.setAttribute("aria-hidden", "true");
        giftButtons[closingIndex].classList.remove("is-opening");
        giftButtons[closingIndex].focus({ preventScroll: true });
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => {
          if (activeGift < 0) card.classList.remove("proposal");
        }, 380);
      }

      function showTreeGreeting() {
        treeUnlocked = true;
        treeGateNotice.hidden = true;
        if (greetingOverlay.classList.contains("is-visible")) return;
        greetingOverlay.classList.add("is-visible");
        greetingOverlay.setAttribute("aria-hidden", "false");
        closeGreeting.focus({ preventScroll: true });
      }

      function closeTreeGreeting() {
        greetingOverlay.classList.remove("is-visible");
        greetingOverlay.setAttribute("aria-hidden", "true");
        treeTrigger.focus({ preventScroll: true });
      }

      function openGift(index, button) {
        if (!treeUnlocked) {
          treeGateNotice.hidden = false;
          treeGateNotice.classList.remove("is-reminder");
          void treeGateNotice.offsetWidth;
          treeGateNotice.classList.add("is-reminder");
          return;
        }
        if (activeGift === index) {
          closeGift();
          return;
        }
        if (activeGift >= 0) giftButtons[activeGift].classList.remove("is-opening");
        clearTimeout(closeTimer);
        activeGift = index;
        giftButtons.forEach((gift, i) => gift.classList.toggle("is-opening", i === index));
        const isProposal = index === 4;
        const keepsake = keepsakes[index];
        hidePhotos();
        card.dataset.gift = String(index);
        card.classList.toggle("proposal", isProposal);
        const proposalIsAccepted = isProposal && proposalAccepted;
        message.textContent = proposalIsAccepted
          ? "You just made me the happiest person alive! 🥰"
          : messages[index];
        surpriseArt.textContent = proposalIsAccepted ? "💖" : keepsake.art;
        surpriseNote.textContent = proposalIsAccepted
          ? "My favorite Christmas wish just came true."
          : isProposal
            ? proposalNote
            : keepsake.note;
        message.classList.remove("reveal");
        void message.offsetWidth;
        message.classList.add("reveal");
        label.textContent = isProposal ? "The most important question" : `A little note for you · ${String(index + 1).padStart(2, "0")}`;
        actions.hidden = !isProposal || proposalIsAccepted;
        replayButton.hidden = !proposalIsAccepted;
        photoHint.classList.remove("is-reminder");
        photoHint.textContent = proposalIsAccepted
          ? "You said YES! Tap the heart to reveal every photo 💕"
          : "Before you close this gift, tap the emoji to see your photos 💕";
        surpriseArt.classList.toggle("is-ready", proposalIsAccepted);
        noMoves = 0;
        noButton.style.transform = "";
        overlay.classList.add("is-visible");
        overlay.setAttribute("aria-hidden", "false");
        closeButton.focus({ preventScroll: true });
        burst(window.innerWidth / 2, window.innerHeight / 2, isProposal ? 100 : 28, isProposal);
      }

      giftButtons.forEach((button) => {
        button.addEventListener("click", () => openGift(Number(button.dataset.gift), button));
      });
      treeTrigger.addEventListener("pointerenter", showTreeGreeting);
      treeTrigger.addEventListener("click", showTreeGreeting);
      closeGreeting.addEventListener("click", closeTreeGreeting);
      greetingOverlay.addEventListener("click", (event) => {
        if (event.target === greetingOverlay) closeTreeGreeting();
      });
      surpriseArt.addEventListener("click", () => {
        if (photoGallery.hidden) {
          if (activeGift === 4 && !proposalAccepted) {
            photoHint.textContent = "First tap YES 💖, then tap the ring to reveal every photo.";
            photoHint.classList.remove("is-reminder");
            void photoHint.offsetWidth;
            photoHint.classList.add("is-reminder");
            return;
          }
          showPhotos([activeGift], false);
        } else {
          hidePhotos();
        }
      });
      photoClose.addEventListener("click", () => hidePhotos(true));
      carouselToggle.addEventListener("click", () => {
        carouselPaused = !carouselPaused;
        updateCarouselControl();
        if (carouselPaused) {
          clearInterval(slideshowTimer);
          photoCard.getAnimations().forEach((animation) => animation.cancel());
          isTransitioning = false;
        } else {
          startCarousel();
        }
      });
      photoGallery.addEventListener("click", (event) => {
        if (event.target === photoGallery) hidePhotos(true);
      });
      photoCard.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "touch") swipeStart = { x: event.clientX, y: event.clientY };
      });
      photoCard.addEventListener("pointerup", (event) => {
        if (!swipeStart) return;
        const deltaX = event.clientX - swipeStart.x;
        const deltaY = event.clientY - swipeStart.y;
        swipeStart = null;
        if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
          navigatePhoto(deltaX < 0 ? 1 : -1);
        }
      });
      photoCard.addEventListener("pointercancel", () => { swipeStart = null; });
      closeButton.addEventListener("click", closeGift);
      overlay.addEventListener("click", (event) => {
        if (event.target !== overlay) return;
        overlay.style.pointerEvents = "none";
        const underlying = document.elementFromPoint(event.clientX, event.clientY);
        overlay.style.pointerEvents = "";
        const gift = underlying && underlying.closest(".gift");
        if (gift) {
          openGift(Number(gift.dataset.gift), gift);
        } else {
          closeGift();
        }
      });
      document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        if (greetingOverlay.classList.contains("is-visible")) closeTreeGreeting();
        else if (activeGift >= 0) closeGift();
      });

      yesButton.addEventListener("click", () => {
        if (proposalAccepted) return;
        proposalAccepted = true;
        message.textContent = "You just made me the happiest person alive! 🥰";
        surpriseArt.textContent = "💖";
        surpriseNote.textContent = "My favorite Christmas wish just came true.";
        photoHint.textContent = "You said YES! Tap the heart to reveal every photo 💕";
        surpriseArt.classList.add("is-ready");
        actions.hidden = true;
        replayButton.hidden = false;
        message.classList.remove("reveal");
        void message.offsetWidth;
        message.classList.add("reveal");
        burst(window.innerWidth / 2, window.innerHeight / 2, 140, true);
      });
      replayButton.addEventListener("click", () => {
        if (!proposalAccepted) return;
        message.classList.remove("reveal");
        void message.offsetWidth;
        message.classList.add("reveal");
        burst(window.innerWidth / 2, window.innerHeight / 2, 100, true);
      });

      function dodgeNo() {
        noMoves++;
        const direction = noMoves % 2 ? 1 : -1;
        noButton.style.transform = `translate(${direction * (30 + noMoves * 14)}px, ${noMoves % 2 ? -24 : 20}px) rotate(${direction * 8}deg)`;
        noButton.animate(
          [{ transform: noButton.style.transform }, { transform: `translate(${direction * 8}px, 0) rotate(0)` }],
          { duration: 360, easing: "cubic-bezier(.2,.8,.2,1)" }
        );
      }
      noButton.addEventListener("pointerenter", dodgeNo);
      noButton.addEventListener("click", dodgeNo);

      const canvas = document.getElementById("snow");
      const context = canvas.getContext("2d");
      const snowToggle = document.getElementById("snowToggle");
      let flakes = [];
      let width = 0;
      let height = 0;
      let snowEnabled = true;
      let snowFrameId = 0;
      function resizeSnow() {
        const scale = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * scale;
        canvas.height = height * scale;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        context.setTransform(scale, 0, 0, scale, 0, 0);
        const amount = Math.min(115, Math.round(width / 9));
        flakes = Array.from({ length: amount }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: .7 + Math.random() * 1.8,
          speed: .35 + Math.random() * .9,
          drift: -.28 + Math.random() * .56,
          opacity: .28 + Math.random() * .62
        }));
      }
      function drawSnow() {
        if (!snowEnabled) {
          snowFrameId = 0;
          context.clearRect(0, 0, width, height);
          return;
        }
        context.clearRect(0, 0, width, height);
        for (const flake of flakes) {
          context.beginPath();
          context.fillStyle = `rgba(255, 250, 239, ${flake.opacity})`;
          context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
          context.fill();
          flake.y += flake.speed;
          flake.x += flake.drift + Math.sin(flake.y * .012) * .18;
          if (flake.y > height + 4) { flake.y = -4; flake.x = Math.random() * width; }
          if (flake.x < -5) flake.x = width + 5;
          if (flake.x > width + 5) flake.x = -5;
        }
        snowFrameId = requestAnimationFrame(drawSnow);
      }

      snowToggle.addEventListener("click", () => {
        snowEnabled = !snowEnabled;
        snowToggle.setAttribute("aria-pressed", String(snowEnabled));
        snowToggle.setAttribute("aria-label", snowEnabled ? "Pause snowfall" : "Start snowfall");
        snowToggle.title = snowEnabled ? "Pause snowfall" : "Start snowfall";
        if (snowEnabled) {
          resizeSnow();
          if (!snowFrameId) snowFrameId = requestAnimationFrame(drawSnow);
        } else {
          cancelAnimationFrame(snowFrameId);
          snowFrameId = 0;
          context.clearRect(0, 0, width, height);
        }
      });

      resizeSnow();
      snowFrameId = requestAnimationFrame(drawSnow);
      window.addEventListener("resize", resizeSnow, { passive: true });
    })();
