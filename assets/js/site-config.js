/**
 * 学术个人主页全局配置（对标 Jon Barron × Zipeng Fu × Guanya Shi 极简范式）
 * --------------------------------------------------------------------------
 * 安全红线：IEEE T-ASE 处于双盲审稿期时，保持 doubleBlindSafeMode = true，
 * 严禁写入精确投稿标题、稿件编号、合作者姓名或私有代码仓库链接。
 */

window.SITE_CONFIG = {
  profile: {
    nameEn: "Si-Xiang Chen",
    nameZh: "陈思祥",
    photo: "assets/media/profile.jpg?v=20261226e",
    photoAlt: "Si-Xiang Chen",
    email: "1165316674@qq.com",
    cvEnUrl: "assets/cv/SiXiang_Chen_CV_Public.pdf",
    cvZhUrl: "assets/cv/SiXiang_Chen_CV_CN_Public.pdf",
    githubUrl: "https://github.com/Chen-dll",
    scholarUrl: ""
  },

  publication1: {
    doubleBlindSafeMode: true,
    blindPreview: {
      safeTitle:
        "Energy-Aware Path Governance for Safe 1 kHz Physical Human-Robot Interaction on Redundant Manipulators",
      authorsHtml:
        "<strong>Si-Xiang Chen</strong> (First Author) · <em>co-authors withheld for double-blind review</em>",
      venueHtml:
        "<em>IEEE Transactions on Automation Science and Engineering (IEEE T-ASE)</em>, Under Double-Blind Review",
      summary:
        "Three-layer closed-form path governor combining error-admissible speed limiting, reservation-compatible rate selection, and positive power regulation. Guarantees finite-time posture completion and interaction port passivity without altering legacy paths, compliant impedance gains, or online numerical optimization. Validated across 37 trials at 1 kHz on a 7-DOF Franka Emika Panda (&lt;3.0 mm error, 37/37 zero safety stops, &gt;60% opposing contact work reduction)."
    },
    acceptedMetadata: {
      title: "",
      authorsHtml: "",
      venueHtml: "",
      summary: "",
      pdfUrl: "",
      codeUrl: ""
    }
  },

  humanoidProject: {
    mediaMode: "video",
    videoSrc: "assets/media/humanoid-demo.mp4?v=20261226e",
    posterSrc: "assets/media/humanoid-poster.jpg?v=20261226e",
    releaseUrl: "https://github.com/HybridRobotics/berkeley-humanoid-lite/releases/tag/v1.1.0"
  },

  feedingProject: {
    mediaMode: "placeholder",
    posterSrc: "assets/media/feeding-poster.svg",
    videoSrc: "",
    iframeUrl: ""
  }
};
