"use client";

import { useEffect, useState } from "react";

const experiences = [
  {
    key: "gym",
    number: "01",
    label: "GYM",
    eyebrow: "MOVE WITH PURPOSE",
    title: "حركة لها معنى.",
    body: "مساحة تُعيد تعريف القوة بهدوء. معدات متكاملة، إيقاع مدروس، وتركيز كامل على النسخة التي تريد الوصول إليها.",
    image: "/balloran/gym-weight-teal.jpg",
    alt: "تمرين أوزان داخل جيم Balloran",
  },
  {
    key: "spa",
    number: "02",
    label: "SPA",
    eyebrow: "A RITUAL OF RELIEF",
    title: "حين يصبح الهدوء طقساً.",
    body: "تفاصيل ناعمة، لمسات خبيرة، ومساحة تمنح جسدك وعقلك فرصة حقيقية للتوقف واستعادة التوازن.",
    image: "/balloran/spa-relaxation.jpg",
    alt: "لحظة استرخاء في سبا Balloran",
  },
  {
    key: "pool",
    number: "03",
    label: "POOL",
    eyebrow: "REFINED. RELAXED. EXCEPTIONAL.",
    title: "صيف بإيقاع أكثر هدوءاً.",
    body: "ماء فيروزي، شمس دافئة، ولحظات تُشاركها مع من تحب. هروب قريب يبدو أبعد بكثير عن صخب المدينة.",
    image: "/balloran/pool-loungers.jpg",
    alt: "كراسي الاسترخاء بجانب مسبح Balloran",
  },
] as const;

const gallery = [
  {
    src: "/balloran/poolside-arrival.jpg",
    alt: "ضيفة تصل إلى منطقة المسبح",
    label: "ARRIVE",
    className: "gallery-card gallery-card--portrait",
  },
  {
    src: "/balloran/spa-massage-face.jpg",
    alt: "جلسة عناية في السبا",
    label: "RESTORE",
    className: "gallery-card gallery-card--wide",
  },
  {
    src: "/balloran/gym-dumbbells.jpg",
    alt: "أثقال رياضية داخل الجيم",
    label: "MOVE",
    className: "gallery-card gallery-card--standard",
  },
  {
    src: "/balloran/pool-overhead.jpg",
    alt: "مشهد علوي للمسبح",
    label: "ESCAPE",
    className: "gallery-card gallery-card--tall",
  },
  {
    src: "/balloran/gym-treadmill.jpg",
    alt: "تمرين على جهاز المشي",
    label: "FOCUS",
    className: "gallery-card gallery-card--standard",
  },
  {
    src: "/balloran/pool-experience.jpg",
    alt: "تجربة الصيف في مسبح Balloran",
    label: "EXHALE",
    className: "gallery-card gallery-card--wide",
  },
] as const;

const navigationItems = [
  { href: "#story", key: "story", label: "الرؤية" },
  { href: "#gym", key: "gym", label: "التجارب" },
  { href: "#moments", key: "moments", label: "اللحظات" },
  { href: "#visit", key: "visit", label: "الزيارة" },
] as const;

export function BalloranLanding() {
  const [navCompact, setNavCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeScene, setActiveScene] = useState(0);
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motionQuery = new URLSearchParams(window.location.search).get("motion");
    let savedMotionPreference: string | null = null;
    try {
      savedMotionPreference = window.localStorage.getItem("balloran-motion");
    } catch {
      savedMotionPreference = null;
    }
    let motionPreference: "cinematic" | "calm" =
      motionQuery === "calm" ||
      (motionQuery !== "full" && savedMotionPreference === "calm")
        ? "calm"
        : "cinematic";
    const motionToggle = document.querySelector<HTMLButtonElement>(
      "[data-motion-toggle]",
    );
    const motionStatus = motionToggle?.querySelector<HTMLElement>(
      "[data-motion-status]",
    );
    const mobileMotion = window.matchMedia("(max-width: 760px)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const heroScene = document.querySelector<HTMLElement>(".hero-scroll");
    const heroStage = document.querySelector<HTMLElement>(".hero");
    const experienceScene = document.querySelector<HTMLElement>(
      ".experience-scroll",
    );
    const experienceStage = document.querySelector<HTMLElement>(
      ".experience-sticky",
    );
    const experienceLayers = Array.from(
      document.querySelectorAll<HTMLElement>("[data-experience-layer]"),
    );
    const experienceCopies = Array.from(
      document.querySelectorAll<HTMLElement>("[data-experience-copy]"),
    );
    const experienceRail = Array.from(
      document.querySelectorAll<HTMLElement>("[data-experience-rail]"),
    );
    const experienceBars = Array.from(
      document.querySelectorAll<HTMLElement>("[data-experience-bar]"),
    );
    const experienceCounter = document.querySelector<HTMLElement>(
      "[data-experience-counter]",
    );
    const pauseScene = document.querySelector<HTMLElement>(".pause-morph");
    const pauseStage = document.querySelector<HTMLElement>(".pause-section");
    const heroImage = document.querySelector<HTMLImageElement>(".hero__image");
    const parallaxElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]"),
    );
    const tiltCards = Array.from(
      document.querySelectorAll<HTMLElement>(".tilt-card"),
    );
    const motionSceneElements = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".hero-scroll, .manifesto, .experience-scroll, .pause-morph, .moments, .day-flow, .visit",
      ),
    );
    const measuredElements = Array.from(
      new Set(
        [
          heroScene,
          experienceScene,
          pauseScene,
          ...parallaxElements,
        ].filter((element): element is HTMLElement => Boolean(element)),
      ),
    );

    root.classList.add("motion-ready", "motion-intro");

    const clamp = (value: number, min = 0, max = 1) =>
      Math.min(Math.max(value, min), max);
    const lerp = (start: number, end: number, progress: number) =>
      start + (end - start) * progress;
    const smoothstep = (start: number, end: number, value: number) => {
      const progress = clamp((value - start) / Math.max(end - start, 0.0001));
      return progress * progress * (3 - 2 * progress);
    };
    const mixRgb = (
      start: readonly [number, number, number],
      end: readonly [number, number, number],
      progress: number,
    ) =>
      start
        .map((channel, index) =>
          Math.round(lerp(channel, end[index], progress)),
        )
        .join(" ");
    const styleCache = new WeakMap<HTMLElement, Map<string, string>>();
    const setVar = (element: HTMLElement | null, name: string, value: string) => {
      if (!element) return;
      let cached = styleCache.get(element);
      if (!cached) {
        cached = new Map<string, string>();
        styleCache.set(element, cached);
      }
      if (cached.get(name) === value) return;
      cached.set(name, value);
      element.style.setProperty(name, value);
    };

    type MotionQuality = "full" | "lite" | "static";
    type ElementMetrics = {
      top: number;
      height: number;
      travel: number;
    };

    const deviceMemory = Number(
      (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8,
    );
    const processorCount = navigator.hardwareConcurrency ?? 8;
    const metrics = new WeakMap<HTMLElement, ElementMetrics>();
    let metricsDirty = true;
    let runtimeLite = false;
    let lastQuality: MotionQuality | "" = "";
    let frameRequest = 0;
    let requestedAt = 0;
    let slowFrameCount = 0;
    let lastExperienceIndex = -1;
    let pointerX = 0;
    let pointerY = 0;
    let pointerActive = false;
    let activeTiltCard: HTMLElement | null = null;
    let disposed = false;

    const getMotionQuality = (): MotionQuality => {
      if (motionPreference === "calm") return "static";
      if (
        runtimeLite ||
        mobileMotion.matches ||
        !finePointer.matches ||
        deviceMemory <= 4 ||
        processorCount <= 4
      ) {
        return "lite";
      }
      return "full";
    };

    const syncMotionPreference = () => {
      const cinematic = motionPreference === "cinematic";
      root.classList.toggle("force-motion", cinematic);
      root.dataset.motionPreference = motionPreference;
      if (motionToggle) {
        motionToggle.setAttribute("aria-pressed", String(cinematic));
        motionToggle.setAttribute(
          "aria-label",
          cinematic
            ? "إيقاف الحركة السينمائية وتفعيل الوضع الهادئ"
            : "تشغيل التجربة السينمائية",
        );
      }
      if (motionStatus) {
        motionStatus.textContent = cinematic ? "CINEMATIC ON" : "MOTION OFF";
      }
    };

    const handleMotionToggle = () => {
      motionPreference =
        motionPreference === "cinematic" ? "calm" : "cinematic";
      try {
        window.localStorage.setItem("balloran-motion", motionPreference);
      } catch {
        // The control still works for this visit when storage is unavailable.
      }
      runtimeLite = false;
      slowFrameCount = 0;
      lastQuality = "";
      syncMotionPreference();
      requestMeasure();
    };

    const syncMotionQuality = (quality: MotionQuality) => {
      if (lastQuality === quality) return;
      lastQuality = quality;
      root.dataset.motionQuality = quality;
    };

    const measureLayout = () => {
      const pageY = window.scrollY;
      const viewportHeight = window.innerHeight;
      measuredElements.forEach((element) => {
        const measurementTarget = element.hasAttribute("data-parallax")
          ? element.closest<HTMLElement>("section") ?? element
          : element;
        const bounds = measurementTarget.getBoundingClientRect();
        const height = measurementTarget.offsetHeight;
        metrics.set(element, {
          top: bounds.top + pageY,
          height,
          travel: Math.max(height - viewportHeight, 1),
        });
      });
      metricsDirty = false;
    };

    const getSceneProgress = (element: HTMLElement | null) => {
      if (!element) return 0;
      const scene = metrics.get(element);
      if (!scene) return 0;
      return clamp((window.scrollY - scene.top) / scene.travel);
    };

    const renderMotion = (timestamp: number) => {
      frameRequest = 0;
      if (document.hidden || disposed) return;
      if (metricsDirty) measureLayout();

      let quality = getMotionQuality();
      const frameDelay = timestamp - requestedAt;
      if (quality === "full" && frameDelay > 28 && frameDelay < 180) {
        slowFrameCount += 1;
        if (slowFrameCount >= 7) {
          runtimeLite = true;
          quality = "lite";
        }
      } else {
        slowFrameCount = Math.max(0, slowFrameCount - 1);
      }
      syncMotionQuality(quality);

      const isMobile = mobileMotion.matches;
      const reduce = quality === "static";
      const depthFactor = quality === "full" ? 1 : quality === "lite" ? 0.34 : 0;
      const movementFactor = quality === "full" ? 1 : isMobile ? 0.42 : 0.62;

      setNavCompact(window.scrollY > 56);

      if (heroStage) {
        const rawHeroProgress = getSceneProgress(heroScene);
        const heroProgress = reduce ? (rawHeroProgress > 0.5 ? 1 : 0) : rawHeroProgress;
        const heroMorph = smoothstep(0.02, 0.88, heroProgress);
        const heroCopyExit = smoothstep(0.18, 0.68, heroProgress);
        const heroDestination = smoothstep(0.68, 0.94, heroProgress);
        const initialTop = isMobile ? 7 : 11;
        const initialRight = isMobile ? 5 : 48;
        const initialBottom = isMobile ? 7 : 10;
        const initialLeft = isMobile ? 5 : 5;
        const pointerInfluence =
          quality === "full" && pointerActive
            ? 1 - smoothstep(0.46, 0.9, heroProgress)
            : 0;
        const heroPointerX = pointerX * pointerInfluence;
        const heroPointerY = pointerY * pointerInfluence;

        setVar(heroStage, "--hero-progress", heroProgress.toFixed(4));
        setVar(heroStage, "--hero-frame-top", `${lerp(initialTop, 0, heroMorph).toFixed(2)}vh`);
        setVar(heroStage, "--hero-frame-right", `${lerp(initialRight, 0, heroMorph).toFixed(2)}vw`);
        setVar(heroStage, "--hero-frame-bottom", `${lerp(initialBottom, 0, heroMorph).toFixed(2)}vh`);
        setVar(heroStage, "--hero-frame-left", `${lerp(initialLeft, 0, heroMorph).toFixed(2)}vw`);
        setVar(heroStage, "--hero-frame-radius", `${lerp(isMobile ? 30 : 48, 0, heroMorph).toFixed(2)}px`);
        setVar(heroStage, "--hero-image-scale", lerp(isMobile ? 1.1 : 1.16, 1.025, heroMorph).toFixed(4));
        setVar(heroStage, "--hero-image-x", `${lerp(isMobile ? 0 : -6, 0, heroMorph).toFixed(2)}vw`);
        setVar(heroStage, "--hero-image-y", `${lerp(-3, 4, heroMorph).toFixed(2)}vh`);
        setVar(
          heroStage,
          "--hero-image-z",
          `${(lerp(-58, 28, heroMorph) * depthFactor).toFixed(2)}px`,
        );
        setVar(
          heroStage,
          "--hero-image-rotate-x",
          `${((lerp(0.8, 0, heroMorph) - heroPointerY * 1.25) * depthFactor).toFixed(3)}deg`,
        );
        setVar(
          heroStage,
          "--hero-image-rotate-y",
          `${((lerp(-1.35, 0, heroMorph) + heroPointerX * 1.45) * depthFactor).toFixed(3)}deg`,
        );
        setVar(heroStage, "--hero-copy-x", `${lerp(0, isMobile ? 0 : -8, heroCopyExit).toFixed(2)}vw`);
        setVar(heroStage, "--hero-copy-y", `${lerp(0, -24 * movementFactor, heroCopyExit).toFixed(2)}vh`);
        setVar(heroStage, "--hero-copy-scale", lerp(1, 0.72, heroCopyExit).toFixed(4));
        setVar(heroStage, "--hero-copy-opacity", (1 - heroCopyExit).toFixed(4));
        setVar(
          heroStage,
          "--hero-copy-z",
          `${(lerp(46, -110, heroCopyExit) * depthFactor).toFixed(2)}px`,
        );
        setVar(
          heroStage,
          "--hero-copy-rotate-x",
          `${(lerp(0, -8, heroCopyExit) * depthFactor).toFixed(3)}deg`,
        );
        setVar(heroStage, "--hero-title-spacing", `${lerp(-0.055, 0.025, heroCopyExit).toFixed(4)}em`);
        setVar(heroStage, "--hero-accent-fill", (1 - smoothstep(0.2, 0.64, heroProgress)).toFixed(4));
        setVar(heroStage, "--hero-destination-opacity", heroDestination.toFixed(4));
        setVar(heroStage, "--hero-destination-y", `${lerp(58, 0, heroDestination).toFixed(2)}px`);
        setVar(
          heroStage,
          "--hero-destination-z",
          `${(lerp(-82, 38, heroDestination) * depthFactor).toFixed(2)}px`,
        );
        setVar(
          heroStage,
          "--hero-destination-rotate-x",
          `${(lerp(9, 0, heroDestination) * depthFactor).toFixed(3)}deg`,
        );
        setVar(heroStage, "--hero-ambient-x", `${(heroPointerX * 14).toFixed(2)}px`);
        setVar(heroStage, "--hero-ambient-y", `${(heroPointerY * 12).toFixed(2)}px`);
        setVar(heroStage, "--hero-veil-opacity", lerp(0.72, 0.48, heroMorph).toFixed(4));
        setVar(heroStage, "--hero-chrome-opacity", (1 - smoothstep(0.28, 0.72, heroProgress)).toFixed(4));
        setVar(
          heroStage,
          "--hero-bg",
          mixRgb([23, 33, 31], [38, 84, 74], smoothstep(0.1, 0.9, heroProgress)),
        );
      }

      if (experienceStage) {
        const rawExperienceProgress = getSceneProgress(experienceScene);
        const experienceProgress = reduce
          ? Math.round(rawExperienceProgress * (experiences.length - 1)) /
            (experiences.length - 1)
          : rawExperienceProgress;
        const phase = reduce
          ? experienceProgress * (experiences.length - 1)
          : experienceProgress < 0.16
            ? 0
            : experienceProgress < 0.42
              ? smoothstep(0.16, 0.42, experienceProgress)
              : experienceProgress < 0.58
                ? 1
                : experienceProgress < 0.84
                  ? 1 + smoothstep(0.58, 0.84, experienceProgress)
                  : 2;
        const currentIndex = clamp(Math.round(phase), 0, experiences.length - 1);
        const transitionPulse = Math.sin((phase % 1) * Math.PI);
        const cameraX = phase <= 1
          ? lerp(-1.4, 1.6, clamp(phase))
          : lerp(1.6, -1.1, clamp(phase - 1));
        const cameraY = phase <= 1
          ? lerp(-0.5, 0.9, clamp(phase))
          : lerp(0.9, -0.7, clamp(phase - 1));

        if (currentIndex !== lastExperienceIndex) {
          lastExperienceIndex = currentIndex;
          setActiveScene(currentIndex);
          if (experienceCounter) {
            experienceCounter.textContent = experiences[currentIndex].number;
          }
        }

        setVar(experienceStage, "--experience-progress", experienceProgress.toFixed(4));
        setVar(experienceStage, "--experience-phase", phase.toFixed(4));
        setVar(
          experienceStage,
          "--experience-camera-x",
          `${(cameraX * depthFactor).toFixed(2)}vw`,
        );
        setVar(
          experienceStage,
          "--experience-camera-y",
          `${(cameraY * depthFactor).toFixed(2)}vh`,
        );
        setVar(
          experienceStage,
          "--experience-camera-z",
          `${(transitionPulse * 22 * depthFactor).toFixed(2)}px`,
        );
        setVar(
          experienceStage,
          "--experience-camera-rotate-y",
          `${(lerp(-0.7, 0.7, clamp(phase / 2)) * depthFactor).toFixed(3)}deg`,
        );
        setVar(
          experienceStage,
          "--experience-camera-scale",
          (1.035 + transitionPulse * 0.018 * depthFactor).toFixed(4),
        );
        const firstHalf = clamp(experienceProgress * 2);
        const secondHalf = clamp((experienceProgress - 0.5) * 2);
        const experienceColor = experienceProgress < 0.5
          ? mixRgb([17, 31, 28], [33, 78, 68], firstHalf)
          : mixRgb([33, 78, 68], [10, 69, 76], secondHalf);
        setVar(experienceStage, "--experience-bg", experienceColor);
        setVar(
          experienceStage,
          "--experience-shade-opacity",
          lerp(0.84, 0.64, experienceProgress).toFixed(4),
        );

        experienceLayers.forEach((layer, index) => {
          const distance = phase - index;
          const entering = distance < 0 ? clamp(distance + 1) : 1;
          const exiting = distance > 0 ? clamp(distance) : 0;
          const opacity = distance < 0 ? entering : 1 - exiting;
          const transitionAmount = distance < 0 ? 1 - entering : exiting;
          const imageX = distance < 0
            ? lerp(20, 0, entering)
            : lerp(0, -10, exiting);
          const imageScale = distance < 0
            ? lerp(0.72, 1.025, entering)
            : lerp(1.025, 0.88, exiting);
          const radius = distance < 0
            ? lerp(52, 0, entering)
            : lerp(0, 30, exiting);
          const clipTop = distance < 0 ? lerp(18, 0, entering) : 0;
          const clipRight = distance < 0 ? lerp(58, 0, entering) : 0;
          const clipBottom = distance < 0 ? lerp(18, 0, entering) : 0;
          const clipLeft = distance < 0 ? 0 : lerp(0, 16, exiting);
          const layerZ = distance < 0
            ? lerp(-138, 0, entering)
            : lerp(0, 84, exiting);
          const layerRotateY = distance < 0
            ? lerp(4.2, 0, entering)
            : lerp(0, -3.2, exiting);

          setVar(layer, "--layer-opacity", opacity.toFixed(4));
          setVar(layer, "--layer-x", `${(imageX * movementFactor).toFixed(2)}vw`);
          setVar(layer, "--layer-z", `${(layerZ * depthFactor).toFixed(2)}px`);
          setVar(
            layer,
            "--layer-rotate-x",
            `${(Math.sin(clamp(transitionAmount) * Math.PI) * 0.8 * depthFactor).toFixed(3)}deg`,
          );
          setVar(
            layer,
            "--layer-rotate-y",
            `${(layerRotateY * depthFactor).toFixed(3)}deg`,
          );
          setVar(layer, "--layer-scale", imageScale.toFixed(4));
          setVar(layer, "--layer-radius", `${radius.toFixed(2)}px`);
          setVar(layer, "--layer-clip-top", `${clipTop.toFixed(2)}%`);
          setVar(layer, "--layer-clip-right", `${clipRight.toFixed(2)}%`);
          setVar(layer, "--layer-clip-bottom", `${clipBottom.toFixed(2)}%`);
          setVar(layer, "--layer-clip-left", `${clipLeft.toFixed(2)}%`);
          setVar(
            layer,
            "--layer-blur",
            `${(quality === "full" ? Math.sin(clamp(transitionAmount) * Math.PI) * 1.1 : 0).toFixed(2)}px`,
          );
          setVar(layer, "--layer-saturation", lerp(0.9, 0.98, opacity).toFixed(3));
          setVar(layer, "--layer-object-y", `${(42 + clamp(distance, -1, 1) * 8).toFixed(2)}%`);
        });

        experienceCopies.forEach((copy, index) => {
          const distance = phase - index;
          const entering = distance < 0 ? clamp(distance + 1) : 1;
          const exiting = distance > 0 ? clamp(distance) : 0;
          const opacity = distance < 0
            ? smoothstep(0.38, 0.98, entering)
            : 1 - smoothstep(0.02, 0.62, exiting);
          const copyX = distance < 0
            ? lerp(16, 0, entering)
            : lerp(0, -18, exiting);
          const copyY = distance < 0
            ? lerp(12, 0, entering)
            : lerp(0, -8, exiting);
          const copyZ = distance < 0
            ? lerp(-72, 42, entering)
            : lerp(42, 92, exiting);
          const copyRotateX = distance < 0
            ? lerp(8, 0, entering)
            : lerp(0, -5, exiting);

          setVar(copy, "--copy-opacity", opacity.toFixed(4));
          setVar(copy, "--copy-x", `${(copyX * movementFactor).toFixed(2)}vw`);
          setVar(copy, "--copy-y", `${(copyY * movementFactor).toFixed(2)}vh`);
          setVar(copy, "--copy-z", `${(copyZ * depthFactor).toFixed(2)}px`);
          setVar(
            copy,
            "--copy-rotate-x",
            `${(copyRotateX * depthFactor).toFixed(3)}deg`,
          );
          setVar(copy, "--copy-scale", lerp(0.88, 1, opacity).toFixed(4));
          setVar(
            copy,
            "--copy-blur",
            `${(quality === "full" ? (1 - opacity) * 1.45 : 0).toFixed(2)}px`,
          );
        });

        experienceRail.forEach((item, index) => {
          const proximity = 1 - clamp(Math.abs(phase - index));
          setVar(item, "--rail-active", proximity.toFixed(4));
          setVar(item, "--rail-opacity", (0.34 + proximity * 0.66).toFixed(4));
          setVar(item, "--rail-shift", `${lerp(0, 12, proximity).toFixed(2)}px`);
        });
        experienceBars.forEach((bar, index) => {
          const fill = clamp(phase - index + 1);
          setVar(bar, "--bar-fill", fill.toFixed(4));
        });
      }

      if (pauseStage) {
        const rawPauseProgress = getSceneProgress(pauseScene);
        const pauseProgress = reduce ? (rawPauseProgress > 0.5 ? 1 : 0) : rawPauseProgress;
        const pauseMorph = smoothstep(0.04, 0.9, pauseProgress);
        const pauseCopyExit = smoothstep(0.2, 0.62, pauseProgress);
        const pauseFinal = smoothstep(0.65, 0.93, pauseProgress);
        const initialTop = isMobile ? 9 : 10;
        const initialRight = isMobile ? 5 : 54;
        const initialBottom = isMobile ? 43 : 10;
        const initialLeft = isMobile ? 5 : 5;
        const pausePointerInfluence =
          quality === "full" && pointerActive
            ? (1 - pauseMorph) * 0.55
            : 0;

        setVar(pauseStage, "--pause-progress", pauseProgress.toFixed(4));
        setVar(pauseStage, "--pause-frame-top", `${lerp(initialTop, 0, pauseMorph).toFixed(2)}vh`);
        setVar(pauseStage, "--pause-frame-right", `${lerp(initialRight, 0, pauseMorph).toFixed(2)}vw`);
        setVar(pauseStage, "--pause-frame-bottom", `${lerp(initialBottom, 0, pauseMorph).toFixed(2)}vh`);
        setVar(pauseStage, "--pause-frame-left", `${lerp(initialLeft, 0, pauseMorph).toFixed(2)}vw`);
        setVar(pauseStage, "--pause-frame-radius", `${lerp(isMobile ? 32 : 48, 0, pauseMorph).toFixed(2)}px`);
        setVar(pauseStage, "--pause-image-scale", lerp(1.15, 1.02, pauseMorph).toFixed(4));
        setVar(pauseStage, "--pause-image-x", `${lerp(isMobile ? 0 : -5, 0, pauseMorph).toFixed(2)}vw`);
        setVar(pauseStage, "--pause-image-y", `${lerp(-5, 4, pauseMorph).toFixed(2)}vh`);
        setVar(
          pauseStage,
          "--pause-image-z",
          `${(lerp(-64, 30, pauseMorph) * depthFactor).toFixed(2)}px`,
        );
        setVar(
          pauseStage,
          "--pause-image-rotate-x",
          `${((lerp(1.2, 0, pauseMorph) - pointerY * pausePointerInfluence) * depthFactor).toFixed(3)}deg`,
        );
        setVar(
          pauseStage,
          "--pause-image-rotate-y",
          `${((lerp(2, 0, pauseMorph) + pointerX * pausePointerInfluence) * depthFactor).toFixed(3)}deg`,
        );
        setVar(pauseStage, "--pause-copy-opacity", (1 - pauseCopyExit).toFixed(4));
        setVar(pauseStage, "--pause-copy-x", `${lerp(0, isMobile ? 0 : 20, pauseCopyExit).toFixed(2)}vw`);
        setVar(pauseStage, "--pause-copy-y", `${lerp(0, isMobile ? 12 : -8, pauseCopyExit).toFixed(2)}vh`);
        setVar(pauseStage, "--pause-copy-scale", lerp(1, 0.84, pauseCopyExit).toFixed(4));
        setVar(
          pauseStage,
          "--pause-copy-z",
          `${(lerp(44, -96, pauseCopyExit) * depthFactor).toFixed(2)}px`,
        );
        setVar(
          pauseStage,
          "--pause-copy-rotate-x",
          `${(lerp(0, -7, pauseCopyExit) * depthFactor).toFixed(3)}deg`,
        );
        setVar(pauseStage, "--pause-final-opacity", pauseFinal.toFixed(4));
        setVar(pauseStage, "--pause-final-y", `${lerp(54, 0, pauseFinal).toFixed(2)}px`);
        setVar(
          pauseStage,
          "--pause-final-z",
          `${(lerp(-82, 38, pauseFinal) * depthFactor).toFixed(2)}px`,
        );
        setVar(
          pauseStage,
          "--pause-final-rotate-x",
          `${(lerp(9, 0, pauseFinal) * depthFactor).toFixed(3)}deg`,
        );
        setVar(pauseStage, "--pause-overlay-opacity", lerp(0.06, 0.62, pauseMorph).toFixed(4));
        const pauseFirstHalf = clamp(pauseProgress * 2);
        const pauseSecondHalf = clamp((pauseProgress - 0.5) * 2);
        setVar(
          pauseStage,
          "--pause-bg",
          pauseProgress < 0.5
            ? mixRgb([247, 242, 234], [61, 143, 125], pauseFirstHalf)
            : mixRgb([61, 143, 125], [20, 45, 40], pauseSecondHalf),
        );
      }

      if (!reduce) {
        const viewportHeight = window.innerHeight;
        const parallaxFactor = quality === "full" ? 1 : 0.34;
        parallaxElements.forEach((element) => {
          const elementMetrics = metrics.get(element);
          if (!elementMetrics) return;
          const top = elementMetrics.top - window.scrollY;
          const bottom = top + elementMetrics.height;
          if (bottom < 0 || top > viewportHeight) return;
          const progress =
            (viewportHeight - top) / (viewportHeight + elementMetrics.height);
          const strength = Number(element.dataset.parallaxStrength ?? 26);
          setVar(
            element,
            "--media-offset",
            `${((progress - 0.5) * strength * parallaxFactor).toFixed(2)}px`,
          );
          setVar(
            element,
            "--media-depth",
            `${((progress - 0.5) * 26 * depthFactor).toFixed(2)}px`,
          );
        });
      }
    };

    const requestRender = () => {
      if (frameRequest || document.hidden || disposed) return;
      requestedAt = window.performance.now();
      frameRequest = window.requestAnimationFrame(renderMotion);
    };

    const requestMeasure = () => {
      metricsDirty = true;
      requestRender();
    };

    let introReady = !heroImage;
    let introMinimumPassed = false;
    let introFinished = false;
    const finishIntro = () => {
      if (introFinished) return;
      introFinished = true;
      root.classList.remove("motion-intro");
    };
    const maybeFinishIntro = () => {
      if (introReady && introMinimumPassed) finishIntro();
    };
    const handleHeroReady = () => {
      introReady = true;
      maybeFinishIntro();
    };
    const introMinimumTimer = window.setTimeout(() => {
      introMinimumPassed = true;
      maybeFinishIntro();
    }, 1550);
    const introFallbackTimer = window.setTimeout(finishIntro, 2300);

    if (heroImage) {
      if (heroImage.complete) {
        void heroImage.decode().catch(() => undefined).finally(handleHeroReady);
      } else {
        heroImage.addEventListener("load", handleHeroReady, { once: true });
        heroImage.addEventListener("error", handleHeroReady, { once: true });
      }
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.13, rootMargin: "0px 0px -7%" },
    );

    document
      .querySelectorAll<HTMLElement>(
        ".reveal, .image-reveal, .stagger-group, .line-grow, .reveal-section",
      )
      .forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const section = (visible.target as HTMLElement).dataset.navSection;
        if (section) setActiveSection(section);
      },
      {
        threshold: [0.01, 0.04, 0.1],
        rootMargin: "-30% 0px -52%",
      },
    );

    document
      .querySelectorAll<HTMLElement>("[data-nav-section]")
      .forEach((element) => sectionObserver.observe(element));

    const motionNearObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-motion-near", entry.isIntersecting);
        });
        requestMeasure();
      },
      { threshold: 0, rootMargin: "70% 0px" },
    );
    motionSceneElements.forEach((element) => motionNearObserver.observe(element));

    const resizeObserver = new ResizeObserver(requestMeasure);
    measuredElements.forEach((element) => resizeObserver.observe(element));

    const resetTilt = (card: HTMLElement | null) => {
      if (!card) return;
      setVar(card, "--tilt-x", "0deg");
      setVar(card, "--tilt-y", "0deg");
      setVar(card, "--image-x", "0px");
      setVar(card, "--image-y", "0px");
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!finePointer.matches || getMotionQuality() !== "full") {
        pointerActive = false;
        resetTilt(activeTiltCard);
        activeTiltCard = null;
        return;
      }
      pointerX = clamp(event.clientX / Math.max(window.innerWidth, 1) - 0.5, -0.5, 0.5);
      pointerY = clamp(event.clientY / Math.max(window.innerHeight, 1) - 0.5, -0.5, 0.5);
      pointerActive = true;

      const eventTarget = event.target instanceof Element ? event.target : null;
      const nextCard = eventTarget?.closest<HTMLElement>(".tilt-card") ?? null;
      if (nextCard !== activeTiltCard) {
        resetTilt(activeTiltCard);
        activeTiltCard = nextCard;
      }

      if (activeTiltCard && getMotionQuality() === "full") {
        const bounds = activeTiltCard.getBoundingClientRect();
        const cardX = clamp((event.clientX - bounds.left) / bounds.width - 0.5, -0.5, 0.5);
        const cardY = clamp((event.clientY - bounds.top) / bounds.height - 0.5, -0.5, 0.5);
        setVar(activeTiltCard, "--tilt-x", `${(cardY * -3.4).toFixed(3)}deg`);
        setVar(activeTiltCard, "--tilt-y", `${(cardX * 3.4).toFixed(3)}deg`);
        setVar(activeTiltCard, "--image-x", `${(cardX * -9).toFixed(2)}px`);
        setVar(activeTiltCard, "--image-y", `${(cardY * -9).toFixed(2)}px`);
      } else {
        resetTilt(activeTiltCard);
      }
      requestRender();
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      pointerX = 0;
      pointerY = 0;
      resetTilt(activeTiltCard);
      activeTiltCard = null;
      requestRender();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const handleVisibilityChange = () => {
      if (!document.hidden) requestMeasure();
    };

    const mediaQueries = [reducedMotion, mobileMotion, finePointer];
    mediaQueries.forEach((query) => query.addEventListener("change", requestMeasure));
    document.fonts?.ready.then(() => {
      if (!disposed) requestMeasure();
    });

    syncMotionPreference();
    syncMotionQuality(getMotionQuality());
    requestRender();
    window.addEventListener("scroll", requestRender, { passive: true });
    window.addEventListener("resize", requestMeasure);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("load", requestMeasure, { once: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionToggle?.addEventListener("click", handleMotionToggle);

    return () => {
      disposed = true;
      window.clearTimeout(introMinimumTimer);
      window.clearTimeout(introFallbackTimer);
      heroImage?.removeEventListener("load", handleHeroReady);
      heroImage?.removeEventListener("error", handleHeroReady);
      if (frameRequest) window.cancelAnimationFrame(frameRequest);
      root.classList.remove("motion-ready", "motion-intro", "force-motion");
      delete root.dataset.motionQuality;
      delete root.dataset.motionPreference;
      window.removeEventListener("scroll", requestRender);
      window.removeEventListener("resize", requestMeasure);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("load", requestMeasure);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionToggle?.removeEventListener("click", handleMotionToggle);
      mediaQueries.forEach((query) => query.removeEventListener("change", requestMeasure));
      revealObserver.disconnect();
      sectionObserver.disconnect();
      motionNearObserver.disconnect();
      resizeObserver.disconnect();
      tiltCards.forEach((card) => resetTilt(card));
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="site-shell">
      <header
        className={`navbar ${navCompact ? "navbar--compact" : ""} ${
          menuOpen ? "navbar--open" : ""
        }`}
      >
        <a className="navbar__brand" href="#top" onClick={closeMenu}>
          <img
            src="/balloran/logo-balloran.jpg"
            alt="شعار Balloran"
            width="64"
            height="64"
          />
          <span>
            <strong>BALLORAN</strong>
            <small>GYM · SPA · BLUE LOUNGE</small>
          </span>
        </a>

        <nav className="navbar__links" aria-label="التنقل الرئيسي">
          {navigationItems.map((item) => (
            <a
              className={activeSection === item.key ? "is-active" : ""}
              href={item.href}
              aria-current={activeSection === item.key ? "page" : undefined}
              key={item.key}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="navbar__book" href="tel:+963930030197">
          <span className="navbar__book-label">احجز تجربتك</span>
          <span className="navbar__book-arrow" aria-hidden="true">↗</span>
        </a>

        <button
          className="navbar__menu"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
        </button>

        <div className="mobile-navigation" id="mobile-navigation">
          {navigationItems.map((item) => (
            <a
              className={activeSection === item.key ? "is-active" : ""}
              href={item.href}
              aria-current={activeSection === item.key ? "page" : undefined}
              onClick={closeMenu}
              key={item.key}
            >
              {item.label}
            </a>
          ))}
          <a href="tel:+963930030197" onClick={closeMenu}>احجز تجربتك</a>
        </div>
      </header>

      <button
        className="motion-toggle"
        type="button"
        data-motion-toggle
        aria-pressed="true"
        aria-label="إيقاف الحركة السينمائية وتفعيل الوضع الهادئ"
      >
        <span className="motion-toggle__pulse" aria-hidden="true" />
        <span data-motion-status>CINEMATIC ON</span>
      </button>

      <section
        className="hero-scroll"
        id="top"
        data-nav-section="top"
      >
        <div className="hero" aria-labelledby="hero-title">
          <div className="hero__frame">
            <img
              className="hero__image"
              src="/balloran/pool-loungers.jpg"
              alt="مشهد كراسي الاسترخاء بجانب مسبح Balloran"
              width="1080"
              height="1350"
              decoding="async"
              fetchPriority="high"
            />
            <div className="hero__veil" aria-hidden="true" />
          </div>
          <div className="hero__side-note" aria-hidden="true">
            FOUR SEASONS DAMASCUS · WELLNESS EXPERIENCE
          </div>

          <div className="hero__content">
            <p className="overline">BALLORAN · DAMASCUS</p>
            <h1 id="hero-title" className="display-en">
              <span className="hero__title-line">
                <span>Your Escape,</span>
              </span>
              <span className="hero__title-line hero__title-line--accent">
                <em>Elevated.</em>
              </span>
            </h1>
            <p className="hero__arabic">
              مساحتك للعافية،
              <br />
              صُممت لتستعيد توازنك.
            </p>
            <div className="hero__actions">
              <a className="button button--light" href="tel:+963930030197">
                <span className="button__label">احجز تجربتك</span>
                <span className="button__arrow" aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#story">
                اكتشف Balloran
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="hero__destination" aria-hidden="true">
            <p>ONE DESTINATION · THREE RHYTHMS</p>
            <h2>
              ثلاثة إيقاعات.
              <em> تجربة واحدة.</em>
            </h2>
          </div>

          <div className="hero__scroll" aria-hidden="true">
            <span>SCROLL TO EXPERIENCE</span>
            <i />
          </div>
        </div>
      </section>

      <section className="manifesto" id="story" data-nav-section="story">
        <div className="manifesto__rule line-grow" aria-hidden="true" />
        <div className="manifesto__index reveal reveal-left">01 / OUR PHILOSOPHY</div>
        <div className="manifesto__copy">
          <p className="overline overline--dark reveal reveal-up">
            ONE DESTINATION · THREE RHYTHMS
          </p>
          <h2 className="reveal reveal-mask">
            <span className="heading-line">
              <span>ثلاثـة إيقاعات.</span>
            </span>
            <span className="heading-line">
              <span className="heading-accent">تجربة واحدة.</span>
            </span>
          </h2>
          <p className="reveal reveal-up reveal-slow">
            تبدأ بالحركة، تمرّ بلحظة استعادة، وتنتهي بهدوء الماء. في Balloran،
            لا تأتي العافية كخدمة منفصلة، بل كرحلة متكاملة صُممت لتعيد ترتيب
            يومك من الداخل إلى الخارج.
          </p>
        </div>
        <div className="manifesto__mark reveal reveal-scale" aria-hidden="true">
          <span className="manifesto__petal manifesto__petal--mint" />
          <span className="manifesto__petal manifesto__petal--coral" />
          <span className="manifesto__petal manifesto__petal--silver" />
        </div>
      </section>

      <section
        className="experience-scroll"
        aria-label="تجارب Balloran"
        data-nav-section="gym"
      >
        <div className="experience-sticky">
          <div className="experience__layers" aria-hidden="true">
            {experiences.map((experience, index) => (
              <img
                key={experience.key}
                className="experience__image"
                data-experience-layer
                data-layer-index={index}
                src={experience.image}
                alt=""
                width="1080"
                height="1350"
                decoding="async"
                loading={index === 0 ? "eager" : "lazy"}
              />
            ))}
          </div>
          <div className="experience__shade" aria-hidden="true" />

          <div className="experience__topline line-grow">
            <span>02 / THE BALLORAN JOURNEY</span>
            <span><b data-experience-counter>01</b> / 03</span>
          </div>

          <div className="experience__rail" aria-hidden="true">
            {experiences.map((experience, index) => (
              <span
                key={experience.key}
                data-experience-rail
                className={activeScene === index ? "is-active" : ""}
              >
                {experience.label}
              </span>
            ))}
          </div>

          <div className="experience__copy-stack" aria-hidden="true">
            {experiences.map((experience, index) => (
              <div
                className="experience__copy"
                data-experience-copy
                data-copy-index={index}
                key={experience.key}
              >
                <p>{experience.eyebrow}</p>
                <h2>{experience.title}</h2>
                <span>{experience.body}</span>
              </div>
            ))}
          </div>

          <div className="experience__progress" aria-hidden="true">
            {experiences.map((experience, index) => (
              <i
                key={experience.key}
                data-experience-bar
                className={activeScene === index ? "is-active" : ""}
              />
            ))}
          </div>
        </div>

        <div className="experience-triggers">
          {experiences.map((experience, index) => (
            <div
              className="experience-trigger"
              data-scene={index}
              id={experience.key}
              key={experience.key}
            >
              <h2 className="sr-only">
                {experience.label}: {experience.title}
              </h2>
              <p className="sr-only">{experience.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pause-morph">
        <div className="pause-section">
        <div className="pause-section__image">
          <img
            src="/balloran/spa-massage-face.jpg"
            alt="جلسة عناية واسترخاء في سبا Balloran"
            width="1349"
            height="1685"
            decoding="async"
            loading="lazy"
          />
          <span>A QUIETER KIND OF LUXURY</span>
        </div>
        <div className="pause-section__copy">
          <p className="overline overline--dark">
            THE ART OF THE PAUSE
          </p>
          <h2 className="display-en">
            <span className="heading-line">
              <span>A ritual</span>
            </span>
            <span className="heading-line">
              <span><em>of relief.</em></span>
            </span>
          </h2>
          <p>
            الفخامة الحقيقية ليست في كثرة التفاصيل، بل في المساحة التي تتركها
            لك. لحظة صامتة، لمسة مدروسة، ووقت يعود ملكك من جديد.
          </p>
          <a className="arrow-link" href="#visit">
            استكشف تجربة السبا
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="pause-section__final" aria-hidden="true">
          <p>A QUIETER KIND OF LUXURY</p>
          <h2 className="display-en">A ritual <em>of relief.</em></h2>
        </div>
        </div>
      </section>

      <section className="moments" id="moments" data-nav-section="moments">
        <div className="moments__rule line-grow" aria-hidden="true" />
        <div className="moments__heading">
          <div>
            <p className="overline overline--dark reveal reveal-left">
              03 / MOMENTS AT BALLORAN
            </p>
            <h2 className="reveal reveal-mask">
              <span className="heading-line">
                <span>لحظات تُعاش.</span>
              </span>
              <span className="heading-line">
                <span className="heading-accent">لا تُشرح.</span>
              </span>
            </h2>
          </div>
          <p className="reveal reveal-right reveal-slow">
            بين ضوء الصباح، تركيز التمرين، وهدوء ما بعد السبا، تتشكل تجربة
            Balloran من تفاصيل صغيرة تبقى في الذاكرة.
          </p>
        </div>

        <div className="gallery-grid stagger-group">
          {gallery.map((item, index) => (
            <figure
              className={`${item.className} image-reveal stagger-item tilt-card`}
              style={{ "--stagger-index": index } as React.CSSProperties}
              key={item.src}
            >
              <img
                src={item.src}
                alt={item.alt}
                width="1080"
                height="1350"
                decoding="async"
                loading="lazy"
              />
              <figcaption>
                <span>{item.label}</span>
                <i aria-hidden="true">↗</i>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="day-flow reveal-section" aria-labelledby="day-flow-title">
        <div className="day-flow__heading">
          <p className="overline reveal reveal-left">YOUR DAY, REIMAGINED</p>
          <h2 id="day-flow-title" className="display-en reveal reveal-mask">
            <span className="heading-line">
              <span>From movement</span>
            </span>
            <span className="heading-line">
              <span><em>to stillness.</em></span>
            </span>
          </h2>
        </div>
        <div className="day-flow__steps stagger-group">
          <article className="stagger-item" style={{ "--stagger-index": 0 } as React.CSSProperties}>
            <span>01</span>
            <h3>MOVE</h3>
            <p>ابدأ بطاقة مقصودة، وحرّك يومك نحو أفضل نسخة منك.</p>
          </article>
          <article className="stagger-item" style={{ "--stagger-index": 1 } as React.CSSProperties}>
            <span>02</span>
            <h3>RESTORE</h3>
            <p>دع الإيقاع يهدأ، واستعد مساحتك الداخلية من جديد.</p>
          </article>
          <article className="stagger-item" style={{ "--stagger-index": 2 } as React.CSSProperties}>
            <span>03</span>
            <h3>ESCAPE</h3>
            <p>اختم اليوم تحت الشمس، بالقرب من الماء ومن تحب.</p>
          </article>
        </div>
      </section>

      <section
        className="visit reveal-section"
        id="visit"
        data-nav-section="visit"
      >
        <img
          src="/balloran/poolside-lifestyle.jpg"
          alt="لحظة اجتماعية بجانب مسبح Balloran"
          width="1080"
          height="1350"
          decoding="async"
          loading="lazy"
          data-parallax
          data-parallax-strength="28"
        />
        <div className="visit__overlay" />
        <div className="visit__content">
          <p className="overline reveal reveal-up">
            YOUR ESCAPE IS CLOSER THAN YOU THINK
          </p>
          <h2 className="display-en reveal reveal-mask">
            <span className="heading-line">
              <span>Make space</span>
            </span>
            <span className="heading-line">
              <span><em>for yourself.</em></span>
            </span>
          </h2>
          <p className="reveal reveal-up reveal-slow">
            في Four Seasons Damascus، تنتظرك لحظة صنعت خصيصاً لك.
          </p>
          <div className="visit__actions reveal reveal-up">
            <a className="button button--coral" href="tel:+963930030197">
              <span className="button__label">احجز الآن</span>
              <span className="button__arrow" aria-hidden="true">↗</span>
            </a>
            <a className="visit__phone" href="tel:+963930030197" dir="ltr">
              0930 030 197
            </a>
          </div>
        </div>
      </section>

      <footer className="footer stagger-group">
        <div className="footer__brand stagger-item" style={{ "--stagger-index": 0 } as React.CSSProperties}>
          <img
            src="/balloran/logo-balloran.jpg"
            alt="Balloran"
            width="96"
            height="96"
            decoding="async"
            loading="lazy"
          />
          <div>
            <strong>BALLORAN</strong>
            <span>GYM · SPA · THE BLUE LOUNGE</span>
          </div>
        </div>
        <div className="footer__location stagger-item" style={{ "--stagger-index": 1 } as React.CSSProperties}>
          <small>LOCATION</small>
          <p>Four Seasons Damascus<br />دمشق، سوريا</p>
        </div>
        <div className="footer__contact stagger-item" style={{ "--stagger-index": 2 } as React.CSSProperties}>
          <small>RESERVATIONS</small>
          <a href="tel:+963930030197" dir="ltr">0930 030 197</a>
        </div>
        <div className="footer__bottom stagger-item" style={{ "--stagger-index": 3 } as React.CSSProperties}>
          <span>© 2026 BALLORAN</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
