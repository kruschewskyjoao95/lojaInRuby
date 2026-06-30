import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [
    "modal", "heightInput", "weightInput", "ageInput", "fitPreference",
    "resultCard", "recommendedSize", "accuracyText", "detailsText"
  ]

  open(event) {
    event.preventDefault()
    this.modalTarget.classList.remove("hidden")
    this.resultCardTarget.classList.add("hidden")
  }

  close() {
    this.modalTarget.classList.add("hidden")
  }

  calculate(event) {
    event.preventDefault()

    const height = parseFloat(this.heightInputTarget.value)
    const weight = parseFloat(this.weightInputTarget.value)
    const age = parseInt(this.ageInputTarget.value)
    const preference = this.fitPreferenceTarget.value

    if (!height || !weight || !age) {
      alert("Por favor, preencha todos os campos para calcular.")
      return
    }

    // Calculate BMI
    const heightM = height / 100
    const bmi = weight / (heightM * heightM)

    // Base Sizing estimation based on BMI
    let size = "M"
    let confidence = 85

    if (bmi < 18.5) {
      size = "P"
      confidence = 88
    } else if (bmi >= 18.5 && bmi < 21.5) {
      size = "P"
      confidence = 90
    } else if (bmi >= 21.5 && bmi < 24.5) {
      size = "M"
      confidence = 92
    } else if (bmi >= 24.5 && bmi < 28) {
      size = "G"
      confidence = 89
    } else {
      size = "GG"
      confidence = 86
    }

    // Apply fit preference adjustment
    let adjustedSize = size
    const sizes = ["PP", "P", "M", "G", "GG", "EG"]
    let sizeIndex = sizes.indexOf(size)

    if (preference === "justo" && sizeIndex > 0) {
      adjustedSize = sizes[sizeIndex - 1]
      confidence -= 3 // preference shifts prediction confidence slightly
    } else if (preference === "folgado" && sizeIndex < sizes.length - 1) {
      adjustedSize = sizes[sizeIndex + 1]
      confidence -= 3
    }

    // Display results
    this.recommendedSizeTarget.textContent = adjustedSize
    this.accuracyTextTarget.textContent = `${confidence}% de precisão`
    
    // Custom description details
    let details = ""
    if (adjustedSize === "P" || adjustedSize === "PP") {
      details = `Com base no seu IMC de ${bmi.toFixed(1)}, você possui uma silhueta esguia. O tamanho ${adjustedSize} assentará perfeitamente nos ombros e busto.`
    } else if (adjustedSize === "M") {
      details = `Seu perfil está alinhado com a média das brasileiras para o tamanho M (IMC: ${bmi.toFixed(1)}). A peça terá um caimento equilibrado e confortável.`
    } else {
      details = `O tamanho ${adjustedSize} é o ideal para garantir o máximo de conforto nas costas e quadril (IMC: ${bmi.toFixed(1)}).`
    }
    
    this.detailsTextTarget.textContent = details

    // Show result card
    this.resultCardTarget.classList.remove("hidden")
    this.resultCardTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }
}
