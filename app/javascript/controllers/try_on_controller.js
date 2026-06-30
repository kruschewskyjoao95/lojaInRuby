import { Controller } from "@hotwired/stimulus"

// SVGs for the clothing overlays
const CLOTHING_SVGS = {
  "vestido-croche-diana": `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 450" width="200" height="450">
      <defs>
        <linearGradient id="crochetGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F5F2EB" />
          <stop offset="50%" stop-color="#E8DFD0" />
          <stop offset="100%" stop-color="#D7C4A9" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" flood-opacity="0.25"/>
        </filter>
        <pattern id="crochetPattern" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="3.5" fill="none" stroke="#C5A880" stroke-width="1.2" opacity="0.75"/>
          <path d="M 0 6 L 12 6 M 6 0 L 6 12" stroke="#C5A880" stroke-width="0.6" opacity="0.5" />
        </pattern>
      </defs>
      <!-- Straps -->
      <path d="M64 12 L64 45 M136 12 L136 45" stroke="#B0936C" stroke-width="3.5" fill="none" stroke-dasharray="1,1.5" />
      <!-- Dress Shape -->
      <path d="M58 45 Q100 52 142 45 L138 120 Q120 180 142 260 Q152 330 158 430 L42 430 Q48 330 58 260 Q80 180 62 120 Z" fill="url(#crochetGrad)" filter="url(#shadow)" />
      <!-- Crochet Pattern Overlay -->
      <path d="M58 45 Q100 52 142 45 L138 120 Q120 180 142 260 Q152 330 158 430 L42 430 Q48 330 58 260 Q80 180 62 120 Z" fill="url(#crochetPattern)" />
      <!-- Scalloped Hem -->
      <path d="M42 430 Q47 425 52 430 Q57 425 62 430 Q67 425 72 430 Q77 425 82 430 Q87 425 92 430 Q97 425 102 430 Q107 425 112 430 Q117 425 122 430 Q127 425 132 430 Q137 425 142 430 Q147 425 152 430 Q157 425 162 430" fill="none" stroke="#9C7E58" stroke-width="4.5" />
    </svg>
  `,
  "top-cropped-perola": `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 180" width="200" height="180">
      <defs>
        <linearGradient id="pearlGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFDFC" />
          <stop offset="50%" stop-color="#F9F3EE" />
          <stop offset="100%" stop-color="#EDDFD5" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" flood-opacity="0.2"/>
        </filter>
      </defs>
      <!-- Halter straps -->
      <path d="M75 10 L100 35 L125 10 L115 10 L100 28 L85 10 Z" fill="url(#pearlGrad)" />
      <!-- Main bodice -->
      <path d="M70 35 Q100 45 130 35 L155 95 Q100 110 45 95 Z" fill="url(#pearlGrad)" filter="url(#shadow)" />
      <!-- Neck collar -->
      <ellipse cx="100" cy="35" rx="30" ry="6" fill="#DCD0C7" />
      <!-- Pearl details along collar -->
      <circle cx="75" cy="36" r="3.5" fill="#FFF" stroke="#E3D6CD" stroke-width="0.5" />
      <circle cx="85" cy="38" r="3.5" fill="#FFF" stroke="#E3D6CD" stroke-width="0.5" />
      <circle cx="95" cy="39" r="3.5" fill="#FFF" stroke="#E3D6CD" stroke-width="0.5" />
      <circle cx="105" cy="39" r="3.5" fill="#FFF" stroke="#E3D6CD" stroke-width="0.5" />
      <circle cx="115" cy="38" r="3.5" fill="#FFF" stroke="#E3D6CD" stroke-width="0.5" />
      <circle cx="125" cy="36" r="3.5" fill="#FFF" stroke="#E3D6CD" stroke-width="0.5" />
      <!-- Bottom pearls -->
      <circle cx="50" cy="92" r="4.5" fill="#FFF" stroke="#DFCFBF" stroke-width="0.8" />
      <circle cx="65" cy="97" r="4.5" fill="#FFF" stroke="#DFCFBF" stroke-width="0.8" />
      <circle cx="80" cy="100" r="4.5" fill="#FFF" stroke="#DFCFBF" stroke-width="0.8" />
      <circle cx="100" cy="101" r="4.5" fill="#FFF" stroke="#DFCFBF" stroke-width="0.8" />
      <circle cx="120" cy="100" r="4.5" fill="#FFF" stroke="#DFCFBF" stroke-width="0.8" />
      <circle cx="135" cy="97" r="4.5" fill="#FFF" stroke="#DFCFBF" stroke-width="0.8" />
      <circle cx="150" cy="92" r="4.5" fill="#FFF" stroke="#DFCFBF" stroke-width="0.8" />
    </svg>
  `,
  "vestido-satin-florence": `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 450" width="200" height="450">
      <defs>
        <linearGradient id="satinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0E3D26" />
          <stop offset="35%" stop-color="#145A32" />
          <stop offset="70%" stop-color="#1E8449" />
          <stop offset="100%" stop-color="#0B5345" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="12" flood-opacity="0.3"/>
        </filter>
      </defs>
      <!-- Straps -->
      <line x1="64" y1="12" x2="64" y2="45" stroke="#0E3D26" stroke-width="2.2" />
      <line x1="136" y1="12" x2="136" y2="45" stroke="#0E3D26" stroke-width="2.2" />
      <!-- Cowl neck bodice and long skirt -->
      <path d="M60 45 Q100 58 140 45 L145 110 Q120 160 148 250 Q158 320 164 430 L36 430 Q42 320 52 250 Q80 160 55 110 Z" fill="url(#satinGrad)" filter="url(#shadow)" />
      <!-- Cowl folds -->
      <path d="M65 52 Q100 68 135 52" stroke="#0A331E" stroke-width="2.5" fill="none" opacity="0.65" />
      <path d="M71 62 Q100 78 129 62" stroke="#0A331E" stroke-width="1.8" fill="none" opacity="0.55" />
      <!-- Waist line drape -->
      <path d="M57 115 Q100 132 143 115" stroke="#0A331E" stroke-width="1.2" fill="none" opacity="0.45" />
      <!-- Skirt folds -->
      <path d="M85 180 Q105 295 80 430" stroke="#145A32" stroke-width="2" fill="none" opacity="0.6" />
      <path d="M120 180 Q110 305 125 430" stroke="#145A32" stroke-width="2" fill="none" opacity="0.6" />
    </svg>
  `,
  "conjunto-croche-sunset": `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 450" width="200" height="450">
      <defs>
        <linearGradient id="sunsetGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FF4E50" />
          <stop offset="35%" stop-color="#F9D423" />
          <stop offset="70%" stop-color="#E91E63" />
          <stop offset="100%" stop-color="#8E24AA" />
        </linearGradient>
        <pattern id="knitPattern" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 0 0 Q 5 5 10 0 Q 5 5 0 0 Z" fill="none" stroke="#FFF" stroke-width="0.8" opacity="0.35" />
        </pattern>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="10" flood-opacity="0.28"/>
        </filter>
      </defs>
      <!-- Top part -->
      <path d="M60 40 L140 40 L145 85 Q100 96 55 85 Z" fill="url(#sunsetGrad)" filter="url(#shadow)" />
      <path d="M60 40 L140 40 L145 85 Q100 96 55 85 Z" fill="url(#knitPattern)" />
      <!-- Halter straps -->
      <path d="M72 40 L100 15 L128 40" stroke="#FF4E50" stroke-width="3" fill="none" />
      <!-- Skirt part (with high waist and midi length) -->
      <path d="M56 110 Q100 105 144 110 L148 220 Q153 300 151 420 L49 420 Q47 300 52 220 Z" fill="url(#sunsetGrad)" filter="url(#shadow)" />
      <path d="M56 110 Q100 105 144 110 L148 220 Q153 300 151 420 L49 420 Q47 300 52 220 Z" fill="url(#knitPattern)" />
    </svg>
  `,
  "blusa-corselet-celine": `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 180" width="200" height="180">
      <defs>
        <linearGradient id="corsetGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#343438" />
          <stop offset="50%" stop-color="#1E1E22" />
          <stop offset="100%" stop-color="#121215" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" flood-opacity="0.35"/>
        </filter>
      </defs>
      <!-- Thin straps -->
      <line x1="62" y1="18" x2="62" y2="50" stroke="#1E1E22" stroke-width="2.5" />
      <line x1="138" y1="18" x2="138" y2="50" stroke="#1E1E22" stroke-width="2.5" />
      <!-- Sweetheart Corset Body -->
      <path d="M50 50 Q75 38 100 53 Q125 38 150 50 L145 125 Q100 138 55 125 Z" fill="url(#corsetGrad)" filter="url(#shadow)" />
      <!-- Boning Lines -->
      <path d="M74 48 L78 128" stroke="#484850" stroke-width="2" fill="none" />
      <path d="M100 53 L100 134" stroke="#5A5A64" stroke-width="2.5" fill="none" />
      <path d="M126 48 L122 128" stroke="#484850" stroke-width="2" fill="none" />
      <!-- Gold zip details -->
      <path d="M100 62 L100 126" stroke="#C9A0DC" stroke-width="1.2" stroke-dasharray="2,2.5" fill="none" opacity="0.8" />
    </svg>
  `,
  "vestido-plissado-aurora": `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 450" width="200" height="450">
      <defs>
        <linearGradient id="auroraGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#EBE3FA" />
          <stop offset="50%" stop-color="#D4C4F4" />
          <stop offset="100%" stop-color="#B29AE6" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" flood-opacity="0.22"/>
        </filter>
      </defs>
      <!-- Puff Sleeves -->
      <ellipse cx="40" cy="70" rx="22" ry="26" fill="url(#auroraGrad)" opacity="0.95" filter="url(#shadow)" />
      <ellipse cx="160" cy="70" rx="22" ry="26" fill="url(#auroraGrad)" opacity="0.95" filter="url(#shadow)" />
      <!-- Bodice -->
      <path d="M55 50 Q100 62 145 50 L140 115 Q100 125 60 115 Z" fill="url(#auroraGrad)" filter="url(#shadow)" />
      <!-- Sweetheart neckline detail -->
      <path d="M55 50 Q100 36 145 50 Q100 50 55 50" fill="#997EC9" />
      <!-- Pleated Skirt -->
      <path d="M60 115 Q100 125 140 115 L158 430 L42 430 Z" fill="url(#auroraGrad)" filter="url(#shadow)" />
      <!-- Pleat line paths -->
      <line x1="68" y1="120" x2="52" y2="430" stroke="#997EC9" stroke-width="1.2" opacity="0.6" />
      <line x1="78" y1="122" x2="68" y2="430" stroke="#997EC9" stroke-width="1.2" opacity="0.6" />
      <line x1="89" y1="123" x2="85" y2="430" stroke="#997EC9" stroke-width="1.2" opacity="0.6" />
      <line x1="100" y1="124" x2="102" y2="430" stroke="#997EC9" stroke-width="1.5" opacity="0.75" />
      <line x1="111" y1="123" x2="119" y2="430" stroke="#997EC9" stroke-width="1.2" opacity="0.6" />
      <line x1="122" y1="122" x2="136" y2="430" stroke="#997EC9" stroke-width="1.2" opacity="0.6" />
      <line x1="132" y1="120" x2="150" y2="430" stroke="#997EC9" stroke-width="1.2" opacity="0.6" />
    </svg>
  `
}

// Configuration details for fitting parameters
const CLOTHING_CONFIGS = {
  "vestido-croche-diana": { scale: 2.1, yOffset: 0.15, xOffset: 0.0, shoulderYRatio: 0.1, type: "dress" },
  "top-cropped-perola": { scale: 2.1, yOffset: 0.18, xOffset: 0.0, shoulderYRatio: 0.19, type: "top" },
  "vestido-satin-florence": { scale: 2.0, yOffset: 0.16, xOffset: 0.0, shoulderYRatio: 0.1, type: "dress" },
  "conjunto-croche-sunset": { scale: 2.1, yOffset: 0.15, xOffset: 0.0, shoulderYRatio: 0.09, type: "dress" },
  "blusa-corselet-celine": { scale: 2.0, yOffset: 0.18, xOffset: 0.0, shoulderYRatio: 0.22, type: "top" },
  "vestido-plissado-aurora": { scale: 2.4, yOffset: 0.14, xOffset: 0.0, shoulderYRatio: 0.11, type: "dress" }
}

export default class extends Controller {
  static targets = [
    "modal", "video", "canvas", "spinner", "errorMsg",
    "scaleVal", "yOffsetVal", "xOffsetVal", "widthVal", "heightVal", "rotationVal",
    "scaleSlider", "yOffsetSlider", "xOffsetSlider", "widthSlider", "heightSlider", "rotationSlider",
    "productSelect"
  ]

  static values = {
    currentKey: String
  }

  connect() {
    this.stream = null
    this.poseTracker = null
    this.cameraHelper = null
    this.active = false
    this.loadedImages = {}
    this.isModelLoaded = false

    // Preload SVG images
    Object.keys(CLOTHING_SVGS).forEach(key => {
      const img = new Image()
      img.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(CLOTHING_SVGS[key].trim())
      this.loadedImages[key] = img
    })
  }

  disconnect() {
    this.stopTryOn()
  }

  async open(event) {
    event.preventDefault()
    this.currentKeyValue = event.currentTarget.dataset.productKey || this.productSelectTarget.value
    
    // Select correct dropdown product if it exists
    if (this.hasProductSelectTarget) {
      this.productSelectTarget.value = this.currentKeyValue
    }

    // Show modal
    this.modalTarget.classList.remove("hidden")
    this.spinnerTarget.classList.remove("hidden")
    this.errorMsgTarget.classList.add("hidden")
    
    this.active = true
    this.resetSliders()

    try {
      // 1. Get webcam permission
      this.stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: "user"
        },
        audio: false
      })
      this.videoTarget.srcObject = this.stream
      await this.videoTarget.play()

      // 2. Load MediaPipe dependencies
      await this.loadMediaPipe()

      // 3. Initialize Pose and Camera loops
      this.initPoseDetection()

    } catch (err) {
      console.error("Erro ao inicializar câmera/MediaPipe:", err)
      this.spinnerTarget.classList.add("hidden")
      this.errorMsgTarget.classList.remove("hidden")
      this.errorMsgTarget.textContent = "Acesso à câmera negado ou erro ao inicializar. Certifique-se de dar permissões de câmera."
    }
  }

  close() {
    this.stopTryOn()
    this.modalTarget.classList.add("hidden")
  }

  stopTryOn() {
    this.active = false
    
    if (this.cameraHelper) {
      this.cameraHelper.stop()
      this.cameraHelper = null
    }

    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop())
      this.stream = null
    }

    if (this.videoTarget) {
      this.videoTarget.srcObject = null
    }

    const ctx = this.canvasTarget.getContext('2d')
    ctx.clearRect(0, 0, this.canvasTarget.width, this.canvasTarget.height)
  }

  async loadMediaPipe() {
    if (window.Pose) return

    this.updateLoadingStatus("Carregando inteligência artificial...")
    
    await this.loadScript("https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js")
    await this.loadScript("https://cdn.jsdelivr.net/npm/@mediapipe/pose/pose.js")
  }

  updateLoadingStatus(text) {
    if (this.hasSpinnerTarget) {
      const label = this.spinnerTarget.querySelector('.loading-label')
      if (label) label.textContent = text
    }
  }

  loadScript(url) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script")
      script.src = url
      script.crossOrigin = "anonymous"
      script.onload = resolve
      script.onerror = () => reject(new Error(`Falha ao carregar script ${url}`))
      document.head.appendChild(script)
    })
  }

  initPoseDetection() {
    if (!window.Pose) return

    this.updateLoadingStatus("Inicializando modelo de pose corporal...")

    this.poseTracker = new window.Pose({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`
    })

    this.poseTracker.setOptions({
      modelComplexity: 1,
      smoothLandmarks: true,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5
    })

    this.poseTracker.onResults(this.onResults.bind(this))

    this.cameraHelper = new window.Camera(this.videoTarget, {
      onFrame: async () => {
        if (this.active && this.poseTracker) {
          await this.poseTracker.send({ image: this.videoTarget })
        }
      },
      width: 640,
      height: 480
    })

    this.cameraHelper.start()
  }

  onResults(results) {
    if (!this.active) return

    // Hide spinner once we get frames
    if (this.hasSpinnerTarget && !this.spinnerTarget.classList.contains('hidden')) {
      this.spinnerTarget.classList.add('hidden')
    }

    const canvas = this.canvasTarget
    const ctx = canvas.getContext('2d')

    // Adjust canvas size to match video aspect ratio or standard width
    const videoWidth = this.videoTarget.videoWidth || 640
    const videoHeight = this.videoTarget.videoHeight || 480
    
    if (canvas.width !== videoWidth || canvas.height !== videoHeight) {
      canvas.width = videoWidth
      canvas.height = videoHeight
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Save context for mirroring
    ctx.save()
    
    // Mirror webcam horizontally
    ctx.translate(canvas.width, 0)
    ctx.scale(-1, 1)

    // Draw video feed
    ctx.drawImage(this.videoTarget, 0, 0, canvas.width, canvas.height)

    // Render clothes overlay
    if (results.poseLandmarks) {
      this.drawClothing(ctx, results.poseLandmarks, canvas.width, canvas.height)
    }

    ctx.restore()

    // Render guide silhouette outside mirroring context so instructions look normal
    if (!results.poseLandmarks) {
      this.drawCalibrationOverlay(ctx, canvas.width, canvas.height)
    }
  }

  drawClothing(ctx, landmarks, w, h) {
    const key = this.currentKeyValue
    const img = this.loadedImages[key]
    const baseConfig = CLOTHING_CONFIGS[key]

    if (!img || !baseConfig || !img.complete) return

    // Landmark indexes:
    // Left Shoulder: 11, Right Shoulder: 12
    // Left Hip: 23, Right Hip: 24
    const shoulderL = landmarks[11]
    const shoulderR = landmarks[12]
    const hipL = landmarks[23]
    const hipR = landmarks[24]

    // Check if shoulders are visible in frame (confidence check)
    if (shoulderL.visibility < 0.4 || shoulderR.visibility < 0.4) {
      return
    }

    // Midpoints
    const midShoulderX = (shoulderL.x + shoulderR.x) / 2
    const midShoulderY = (shoulderL.y + shoulderR.y) / 2
    const midHipX = (hipL.x + hipR.x) / 2
    const midHipY = (hipL.y + hipR.y) / 2

    // Distances
    const shoulderDist = Math.sqrt(
      Math.pow(shoulderL.x - shoulderR.x, 2) + 
      Math.pow(shoulderL.y - shoulderR.y, 2)
    )
    const torsoHeight = Math.sqrt(
      Math.pow(midShoulderX - midHipX, 2) + 
      Math.pow(midShoulderY - midHipY, 2)
    )

    // Angle of shoulders
    const angle = Math.atan2(shoulderL.y - shoulderR.y, shoulderL.x - shoulderR.x)

    // Get slider values
    const userScale = parseFloat(this.scaleSliderTarget.value)
    const userYOffset = parseFloat(this.yOffsetSliderTarget.value)
    const userXOffset = parseFloat(this.xOffsetSliderTarget.value)
    const userWidth = parseFloat(this.widthSliderTarget.value)
    const userHeight = parseFloat(this.heightSliderTarget.value)
    const userRotation = parseFloat(this.rotationSliderTarget.value)

    // Calculate final sizing
    const fitScale = baseConfig.scale * userScale
    const fitYOffset = baseConfig.yOffset + userYOffset
    const fitXOffset = baseConfig.xOffset + userXOffset

    // Clothing dimensions in pixels
    const clothingWidthPx = shoulderDist * fitScale * w * userWidth
    let clothingHeightPx = clothingWidthPx * (img.naturalHeight / img.naturalWidth) * userHeight

    // Position of collar/neckline center
    let chestX = midShoulderX + (midHipX - midShoulderX) * fitYOffset
    let chestY = midShoulderY + (midHipY - midShoulderY) * fitYOffset

    // Add lateral adjustment based on shoulder direction
    const shoulderVecX = shoulderL.x - shoulderR.x
    const shoulderVecY = shoulderL.y - shoulderR.y
    chestX += shoulderVecX * fitXOffset
    chestY += shoulderVecY * fitXOffset

    const centerX = chestX * w
    const centerY = chestY * h

    // Render clothing
    ctx.save()
    ctx.translate(centerX, centerY)
    
    // Rotate relative to shoulders + user rotation
    const totalRotation = angle + (userRotation * Math.PI / 180)
    ctx.rotate(totalRotation)

    // Draw the preloaded SVG
    ctx.drawImage(
      img,
      -clothingWidthPx / 2,
      -clothingHeightPx * baseConfig.shoulderYRatio,
      clothingWidthPx,
      clothingHeightPx
    )

    ctx.restore()
  }

  drawCalibrationOverlay(ctx, w, h) {
    // Semi-transparent background
    ctx.fillStyle = "rgba(0, 0, 0, 0.45)"
    ctx.fillRect(0, 0, w, h)

    // Draw a guidance torso silhouette outline in the center
    ctx.strokeStyle = "rgba(255, 255, 255, 0.6)"
    ctx.lineWidth = 3
    ctx.setLineDash([5, 5])
    
    // Draw guide outline
    ctx.beginPath()
    // Head guide circle
    ctx.arc(w / 2, h * 0.22, h * 0.09, 0, 2 * Math.PI)
    // Torso box
    ctx.moveTo(w * 0.35, h * 0.35)
    ctx.lineTo(w * 0.65, h * 0.35)
    ctx.lineTo(w * 0.6, h * 0.8)
    ctx.lineTo(w * 0.4, h * 0.8)
    ctx.closePath()
    ctx.stroke()
    
    ctx.setLineDash([])

    // Instructions
    ctx.fillStyle = "#FFF"
    ctx.font = "bold 16px Outfit, sans-serif"
    ctx.textAlign = "center"
    ctx.fillText("Posicione-se a 2 metros da câmera", w / 2, h * 0.88)
    
    ctx.font = "14px Outfit, sans-serif"
    ctx.fillStyle = "rgba(255,255,255,0.85)"
    ctx.fillText("Enquadre o tronco e ombros na tela", w / 2, h * 0.93)
  }

  // Action methods
  onProductChange(event) {
    this.currentKeyValue = event.target.value
    this.resetSliders()
  }

  updateSliderValues() {
    this.scaleValTarget.textContent = `${Math.round(this.scaleSliderTarget.value * 100)}%`
    this.yOffsetValTarget.textContent = `${this.yOffsetSliderTarget.value > 0 ? '+' : ''}${Math.round(this.yOffsetSliderTarget.value * 100)}%`
    this.xOffsetValTarget.textContent = `${this.xOffsetSliderTarget.value > 0 ? '+' : ''}${Math.round(this.xOffsetSliderTarget.value * 100)}%`
    this.widthValTarget.textContent = `${Math.round(this.widthSliderTarget.value * 100)}%`
    this.heightValTarget.textContent = `${Math.round(this.heightSliderTarget.value * 100)}%`
    this.rotationValTarget.textContent = `${this.rotationSliderTarget.value}°`
  }

  resetSliders() {
    this.scaleSliderTarget.value = 1.0
    this.yOffsetSliderTarget.value = 0.0
    this.xOffsetSliderTarget.value = 0.0
    this.widthSliderTarget.value = 1.0
    this.heightSliderTarget.value = 1.0
    this.rotationSliderTarget.value = 0
    this.updateSliderValues()
  }

  takeSnapshot() {
    const canvas = this.canvasTarget
    
    // Create temporary link to download canvas image
    const link = document.createElement("a")
    link.download = `amora_boutique_tryon_${this.currentKeyValue}.png`
    link.href = canvas.toDataURL("image/png")
    link.click()
  }
}
