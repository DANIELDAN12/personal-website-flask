
particlesJS('background-animation',{
  particles: {
    number: {
      value: 100, // 粒子的數量
      density: {
        enable: true,
        value_area: 800 // 粒子的密度（區域內每個單位的粒子數量）
      }
    },
    color: {
      value: '#FFA500' // 設定粒子的顏色
    },
    shape: {
      type: 'circle', // 設定粒子的形狀為圓形
      stroke: {
        width: 0,
        color: '#000000'
      },
      polygon: {
        nb_sides: 5 // 多邊形的邊數
      }
    },
    opacity: {
      value: 0.3, // 粒子的不透明度
      random: false,
      anim: {
        enable: false,
        speed: 1,
        opacity_min: 0.1,
        sync: false
      }
    },
    size: {
      value: 5, // 粒子的大小
      random: true,
      anim: {
        enable: false,
        speed: 40,
        size_min: 0.1,
        sync: false
      }
    },
    line_linked: {
      enable: true, // 啟用粒子之間的連線
      distance: 150, // 連線的距離
      color: '#ffffff', // 連線的顏色
      opacity: 0.4, // 連線的不透明度
      width: 1 // 連線的寬度
    },
    move: {
      enable: true, // 啟用粒子的移動效果
      speed: 6, // 粒子的移動速度
      direction: 'none',
      random: false,
      straight: false,
      out_mode: 'out',
      bounce: false,
      attract: {
        enable: false,
        rotateX: 600,
        rotateY: 1200
      }
    }
  },
  interactivity: {
    detect_on: 'canvas',
    events: {
      onhover: {
        enable: true, // 啟用滑鼠懸停事件
        mode: 'repulse' // 滑鼠懸停時的互動模式為排斥效果
      },
      onclick: {
        enable: true, // 啟用點擊事件
        mode: 'push' // 點擊時的互動模式為推動效果
      },
      resize: true
    },
    modes: {
      grab: { // 使用者在滑鼠懸停在粒子上時，粒子之間會連結起來形成線條效果
        distance: 400, // 連結的距離
        line_linked: {
          opacity: 1 // 連結線的不透明度
        }
      },
      bubble: { // 使用者在滑鼠懸停在粒子上時，粒子會放大並產生一個氣泡效果
        distance: 400, // 氣泡的距離
        size: 40, // 氣泡的大小
        duration: 2, // 氣泡效果的持續時間
        opacity: 8, // 氣泡的不透明度
        speed: 3 // 氣泡效果的速度
      },
      repulse: { // 使用者在滑鼠懸停在粒子上時，粒子會產生排斥效果，即相互之間會產生斥力
        distance: 200, // 排斥的距離
        duration: 0.4 // 排斥效果的持續時間
      },
      push: { // 使用者點擊滑鼠時，粒子會產生推動效果，即產生額外的粒子
        particles_nb: 4 // 產生的額外粒子數量
      },
      remove: { // 使用者點擊滑鼠時，粒子會產生移除效果，即粒子會減少到指定數量
        particles_nb: 2 // 移除的粒子數量
      }
    }
  },
  retina_detect: true
});
