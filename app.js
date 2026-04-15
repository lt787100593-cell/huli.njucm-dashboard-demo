/**
 * 南京中医药大学护理学院 - 数据驾驶舱总览页
 * 交互脚本 V2
 */

(function () {
  "use strict";

  // ===== 实时时钟 =====
  function updateDateTime() {
    const el = document.getElementById("datetime");
    if (!el) return;
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const h = String(now.getHours()).padStart(2, "0");
    const mi = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");
    const weekDays = ["日", "一", "二", "三", "四", "五", "六"];
    const w = weekDays[now.getDay()];
    el.textContent = y + "-" + m + "-" + d + " 星期" + w + " " + h + ":" + mi + ":" + s;
  }
  updateDateTime();
  setInterval(updateDateTime, 1000);

  // ===== 数字递增动画 =====
  function animateNumber(el, duration) {
    duration = duration || 1800;
    const target = parseFloat(el.getAttribute("data-target"));
    if (isNaN(target)) return;
    const isDecimal = el.hasAttribute("data-decimal") || String(target).includes(".");
    const start = 0;
    const startTime = performance.now();

    function easeOutQuart(t) {
      return 1 - Math.pow(1 - t, 4);
    }

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);
      const current = start + (target - start) * eased;

      if (isDecimal) {
        el.textContent = current.toFixed(1);
      } else {
        el.textContent = Math.round(current).toLocaleString();
      }

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  // ===== 淡入观察器 =====
  function createFadeObserver() {
    const fadeElements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px" }
    );

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ===== KPI数字触发 =====
  function triggerKPIAnimations() {
    const kpiValues = document.querySelectorAll(".kpi-card .value[data-target]");
    const kpiObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el = entry.target;
            const card = el.closest(".kpi-card");
            const cards = document.querySelectorAll(".kpi-card");
            let delay = 0;
            cards.forEach(function (c, i) {
              if (c.contains(el)) delay = i * 100;
            });
            setTimeout(function () {
              animateNumber(el, 2000);
            }, delay + 300);
            kpiObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );

    kpiValues.forEach(function (el) {
      kpiObserver.observe(el);
    });
  }

  // ===== 右侧数字触发 =====
  function triggerPortraitAnimations() {
    const portraitNums = document.querySelectorAll(".portrait-item .num[data-target]");
    const portraitObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setTimeout(function () {
              animateNumber(entry.target, 1600);
            }, 600);
            portraitObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    portraitNums.forEach(function (el) {
      portraitObserver.observe(el);
    });
  }

  // ===== 时间轴统计数字触发 =====
  function triggerTimelineStatAnimations() {
    const timelineNums = document.querySelectorAll(".timeline-stat .num[data-target]");
    const timelineObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setTimeout(function () {
              animateNumber(entry.target, 1500);
            }, 1500);
            timelineObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    timelineNums.forEach(function (el) {
      timelineObserver.observe(el);
    });
  }

  // ===== 时间轴节点依次点亮 =====
  function animateTimeline() {
    const timelineContainer = document.querySelector(".timeline");
    if (!timelineContainer) return;

    const items = timelineContainer.querySelectorAll(".timeline-item");
    if (items.length === 0) return;

    const timelineObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !timelineContainer.dataset.animated) {
            timelineContainer.dataset.animated = "true";
            items.forEach(function (item, index) {
              setTimeout(function () {
                item.classList.add("visible");
                // 最后一个节点点亮
                if (index === items.length - 1) {
                  item.classList.add("active");
                }
              }, index * 300 + 500);
            });
            timelineObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    timelineObserver.observe(timelineContainer);
  }

  // ===== 成果卡依次出现 =====
  function animateAchievements() {
    const achievementContainer = document.querySelector(".achievements");
    if (!achievementContainer) return;

    const cards = achievementContainer.querySelectorAll(".achievement-card");
    if (cards.length === 0) return;

    const achievementObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !achievementContainer.dataset.animated) {
            achievementContainer.dataset.animated = "true";
            cards.forEach(function (card, index) {
              setTimeout(function () {
                card.classList.add("visible");
              }, index * 120 + 800);
            });
            achievementObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    achievementObserver.observe(achievementContainer);
  }

  // ===== 案例卡依次出现 =====
  function animateCaseCards() {
    const caseContainer = document.querySelector(".case-cards");
    if (!caseContainer) return;

    const cards = caseContainer.querySelectorAll(".case-card");
    if (cards.length === 0) return;

    const caseObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !caseContainer.dataset.animated) {
            caseContainer.dataset.animated = "true";
            cards.forEach(function (card, index) {
              setTimeout(function () {
                card.classList.add("visible");
              }, index * 150 + 900);
            });
            caseObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    caseObserver.observe(caseContainer);
  }

  // ===== 轮播功能 =====
  var currentSlide = 0;
  var slideInterval = null;
  var slideData = [
    { title: "「杏林先锋」党员志愿服务进社区", desc: "年度参与3200人次，服务案例6项入选省级优秀案例" },
    { title: "「传承红色基因」主题党日活动", desc: "将党史学习教育与护理专业实践相结合，获校级最佳党日活动" },
    { title: "样板支部创建与培育工作", desc: "以'七个有力'为标准，2个支部获批省级以上样板支部" },
    { title: "新生入党启蒙教育专题", desc: "引导新生端正入党动机，年度发展党员45人" }
  ];

  function updateSlide(index) {
    var slides = document.querySelectorAll(".carousel-slide");
    var dots = document.querySelectorAll(".dot");
    var titleEl = document.querySelector(".slide-title");
    var descEl = document.querySelector(".slide-desc");
    
    if (slides.length === 0) return;
    
    slides.forEach(function(s) { s.classList.remove("active"); });
    dots.forEach(function(d) { d.classList.remove("active"); });
    
    slides[index].classList.add("active");
    dots[index].classList.add("active");
    
    if (titleEl && slideData[index]) {
      titleEl.textContent = slideData[index].title;
      descEl.textContent = slideData[index].desc;
    }
  }

  function changeSlide(direction) {
    var slides = document.querySelectorAll(".carousel-slide");
    if (slides.length === 0) return;
    
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    updateSlide(currentSlide);
    resetAutoPlay();
  }

  function goToSlide(index) {
    currentSlide = index;
    updateSlide(currentSlide);
    resetAutoPlay();
  }

  function startAutoPlay() {
    slideInterval = setInterval(function() {
      changeSlide(1);
    }, 5000);
  }

  function resetAutoPlay() {
    if (slideInterval) clearInterval(slideInterval);
    startAutoPlay();
  }

  // 暴露全局函数供HTML调用
  window.changeSlide = changeSlide;
  window.goToSlide = goToSlide;

  // ===== 入党服务数字触发 =====
  function triggerServiceAnimations() {
    var serviceNums = document.querySelectorAll(".service-num[data-target]");
    var serviceObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setTimeout(function () {
              animateNumber(entry.target, 1600);
            }, 600);
            serviceObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    serviceNums.forEach(function (el) {
      serviceObserver.observe(el);
    });
  }

  // ===== 窗口缩放处理 =====
  function handleResize() {
    const dashboard = document.querySelector(".dashboard");
    if (!dashboard) return;

    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const targetRatio = 1920 / 1080;
    const windowRatio = windowWidth / windowHeight;

    let scale;
    if (windowRatio > targetRatio) {
      // 窗口更宽，以高度为准
      scale = windowHeight / 1080;
    } else {
      // 窗口更高，以宽度为准
      scale = windowWidth / 1920;
    }

    dashboard.style.transform = "scale(" + scale + ")";
  }

  // ===== 初始化 =====
  function init() {
    handleResize();
    createFadeObserver();
    
    // 延迟触发动画，确保页面渲染完成
    setTimeout(function () {
      triggerKPIAnimations();
      triggerPortraitAnimations();
      triggerTimelineStatAnimations();
      animateTimeline();
      animateAchievements();
      animateCaseCards();
      triggerServiceAnimations();
      startAutoPlay();
    }, 100);
  }

  // 窗口缩放
  window.addEventListener("resize", handleResize);

  // 等待DOM加载完成
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
