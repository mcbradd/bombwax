const sampleImage = document.querySelector("#sample-image");
const sampleStage = document.querySelector("#sample-stage");
const caption = document.querySelector("#sample-caption");
const controls = document.querySelector(".sample-controls");
const samples = {
  model: {
    src: "assets/ring-model.png",
    alt: "Turquoise 3D ring model with a round center stone and leaf-shaped side settings",
    caption: "3D design / Round center, leaf-inspired shoulders",
  },
  render: {
    src: "assets/ring-sample.png",
    alt: "Rendered example of an oval halo engagement ring on a dark reflective surface",
    caption: "Rendered example / A different BombWax ring design",
  },
};
controls.hidden = false;
let selection = 0;
controls.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-sample]");
  if (!button || button.getAttribute("aria-pressed") === "true") return;
  const currentSelection = ++selection;
  const key = button.dataset.sample;
  const sample = samples[key];
  const image = new Image();
  image.src = sample.src;
  try {
    await image.decode();
    if (currentSelection !== selection) return;
    sampleImage.src = sample.src;
    sampleImage.alt = sample.alt;
    sampleStage.classList.toggle("is-render", key === "render");
    caption.textContent = sample.caption;
    controls
      .querySelectorAll("button")
      .forEach((item) =>
        item.setAttribute("aria-pressed", String(item === button)),
      );
  } catch {
    caption.textContent = "This sample could not load. Please try again.";
  }
});

document.querySelector("#brief-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const shape = document.querySelector("#stone").value;
  const details = document.querySelector("#details").value.trim();
  const brief = `BOMBWAX — MY RING DESIGN BRIEF\n\nCenter stone shape: ${shape}\n\nIdeas and reference links:\n${details || "Still exploring — to discuss with the designer."}\n\nThings to consider next:\n- Ring size\n- Metal preference\n- Setting and side stones\n- Reference photos\n- Budget and timing to discuss with the designer\n\nThis is a personal planning brief, not an order.\nNothing has been sent to BombWax.\nOriginal website: https://www.bombwax3d.com/\n`;
  const status = document.querySelector("#brief-status");
  try {
    const url = URL.createObjectURL(
      new Blob([brief], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "my-bombwax-ring-brief.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    status.textContent =
      "Your brief is ready. Check your downloads. Nothing has been sent to BombWax.";
  } catch {
    status.textContent =
      "The download could not start. You can copy your notes or use your browser’s Print option to save them.";
  }
});
