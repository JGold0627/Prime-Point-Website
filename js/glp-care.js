(() => {
  const weightField = document.getElementById("sema-weight");
  const weightSlider = document.getElementById("sema-weight-slider");
  const treatments = document.querySelector(".sema-treatments");
  const weightError = document.querySelector(".sema-weight-error");
  const weightLoss = document.getElementById("sema-loss");
  const finalWeight = document.getElementById("sema-final");

  function updateWeightExample() {
    const treatment = treatments.querySelector("input:checked");
    const rate = Number(treatment.dataset.rate);
    document.getElementById("sema-rate").textContent = rate + "%";
    const valid = weightField.validity.valid;
    weightField.setAttribute("aria-invalid", String(!valid));
    weightError.hidden = valid;
    if (!valid) {
      weightLoss.textContent = "";
      finalWeight.textContent = "";
      return;
    }

    weightSlider.value = weightField.value;
    const pounds = weightSlider.valueAsNumber;
    const progress = (pounds - weightSlider.min) / (weightSlider.max - weightSlider.min);
    weightSlider.style.setProperty("--fill", (progress * 100) + "%");
    weightSlider.setAttribute("aria-valuetext", pounds + " pounds");
    const loss = Math.round(pounds * rate / 100);
    weightLoss.textContent = loss + " lbs";
    finalWeight.textContent = (pounds - loss) + " lbs";
  }

  treatments.addEventListener("change", updateWeightExample);
  weightField.addEventListener("input", updateWeightExample);
  weightSlider.addEventListener("input", () => {
    weightField.value = weightSlider.value;
    updateWeightExample();
  });
  updateWeightExample();

  document.querySelectorAll(".semaglutide-faq-list").forEach((faqList) => {
    const questions = [...faqList.querySelectorAll(".semaglutide-faq-item")];

    questions.forEach((question) => {
      question.addEventListener("toggle", () => {
        if (!question.open) {
          return;
        }

        questions.forEach((otherQuestion) => {
          if (otherQuestion !== question) {
            otherQuestion.open = false;
          }
        });
      });
    });
  });
})();
